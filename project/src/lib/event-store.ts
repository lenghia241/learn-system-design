// Event Store - Database layer for Event Sourcing
// This handles saving and reading events from PostgreSQL + Redis

import { BaseEvent, StreamId, EventId } from '@/types/events'

// ===== EVENT STORE INTERFACE =====
// Contract that any Event Store implementation must follow
export interface EventStore {
  // Save events to a stream (with optional version checking for concurrency)
  appendToStream(
    streamId: StreamId, 
    events: BaseEvent[], 
    expectedVersion?: number
  ): Promise<void>
  
  // Read all events for a specific stream (e.g., all events for task-123)
  readStream(streamId: StreamId, fromVersion?: number): Promise<BaseEvent[]>
  
  // Read all events in the system (for projections and analytics)
  readAllEvents(fromPosition?: number): Promise<BaseEvent[]>
}

// ===== POSTGRESQL + REDIS IMPLEMENTATION =====
// Production-ready Event Store using PostgreSQL for persistence and Redis for caching

export class PostgreSQLEventStore implements EventStore {
  constructor(
    private prisma: any,        // Prisma client for PostgreSQL
    private redis: any          // Redis client for caching
  ) {}

  // ===== APPEND EVENTS TO STREAM =====
  // This is the core write operation - saves events with concurrency control
  async appendToStream(
    streamId: StreamId, 
    events: BaseEvent[], 
    expectedVersion?: number
  ): Promise<void> {
    // Use database transaction to ensure all events save or none (atomicity)
    await this.prisma.$transaction(async (tx: any) => {
      
      // CONCURRENCY CONTROL: Check if someone else modified this stream
      if (expectedVersion !== undefined) {
        const currentVersion = await this.getStreamVersion(streamId, tx)
        if (currentVersion !== expectedVersion) {
          // Someone else already saved events - throw error
          throw new Error(`Version conflict. Expected ${expectedVersion}, got ${currentVersion}`)
        }
      }

      // SAVE ALL EVENTS: Store each event in the database
      for (const event of events) {
        await tx.event.create({
          data: {
            id: event.id,
            streamId: event.streamId,
            type: event.type,
            data: event.data,           // JSON data stored as-is
            metadata: event.metadata,   // Audit trail information
            timestamp: event.timestamp,
            version: event.version
          }
        })
      }

      // CACHE INVALIDATION: Remove cached data for this stream
      await this.redis.del(`stream:${streamId}`)
      
      // REAL-TIME NOTIFICATIONS: Publish events for live updates
      await this.publishEvents(events)
    })
  }
