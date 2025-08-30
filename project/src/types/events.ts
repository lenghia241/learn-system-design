// Event Sourcing Core Types for TaskFlow Enterprise
// This file defines ALL possible events in our system

// ===== BASE TYPES =====
// These are the building blocks for all events

export type EventId = string        // Unique identifier for each event
export type StreamId = string       // Groups related events (e.g., all events for Task #123)
export type UserId = string         // User who triggered the event
export type ProjectId = string      // Project context
export type TaskId = string         // Task context

// ===== BASE EVENT INTERFACE =====
// Every event in our system must follow this structure

export interface BaseEvent {
  id: EventId                        // Unique event identifier
  streamId: StreamId                 // Which "stream" this event belongs to
  type: string                       // Event type (TaskCreated, TaskAssigned, etc.)
  data: Record<string, any>          // The actual event data (varies by type)
  metadata: EventMetadata            // Who, when, why information
  timestamp: Date                    // When this event happened
  version: number                    // Event version in the stream (1, 2, 3...)
}

// ===== EVENT METADATA =====
// Critical for audit trails and debugging

export interface EventMetadata {
  userId: UserId                     // WHO triggered this event
  correlationId?: string             // Links related events together
  causationId?: string               // What event caused this event
  clientIp?: string                  // Security/audit information
  userAgent?: string                 // What browser/app was used
}

// ===== TASK EVENTS =====
// All the things that can happen to a task

export interface TaskCreatedEvent extends BaseEvent {
  type: 'TaskCreated'                // Exact string for type safety
  data: {
    taskId: TaskId
    projectId: ProjectId
    title: string
    description?: string
    assigneeId?: UserId              // Optional - task might be unassigned
    priority: 'low' | 'medium' | 'high' | 'urgent'  // Only these 4 values allowed
    status: 'todo' | 'in_progress' | 'review' | 'done'
    dueDate?: Date                   // Optional deadline
    tags: string[]                   // Array of tags for categorization
  }
}
