# Event Sourcing Architecture

**Session 2 - Step 2: Understanding Event Sourcing Implementation**

---

## 🎯 **Learning Objective**
Understand WHY Event Sourcing is critical for enterprise applications and HOW to implement it with TypeScript.

---

## 🚨 **The Problem with Traditional CRUD**

### **Lost History Problem**
```
Traditional CRUD:
Task: "Fix login bug" → Status: "Done" 
❌ WHO changed it? WHEN? WHY? = LOST FOREVER
```

### **Enterprise Issues:**
- **Audit Compliance**: No trace of who did what when
- **Collaboration Conflicts**: Last edit wins, previous work lost  
- **Debugging**: Can't see what happened before bugs occurred
- **Analytics**: No way to measure actual task completion times

---

## ✅ **Event Sourcing Solution**

### **Store Events, Not State**
```
TRADITIONAL CRUD:
tasks_table: { id: 1, title: "Fix bug", status: "done" }

EVENT SOURCING:
events_table: 
{ type: "TaskCreated", data: { title: "Fix bug", status: "todo" } }
{ type: "TaskAssigned", data: { assignee: "John" } }
{ type: "TaskStatusChanged", data: { from: "todo", to: "done" } }
```

### **Key Principles:**
- **Immutable**: Events never change once written
- **Append-Only**: Only add new events, never update/delete
- **Complete History**: Can reconstruct any point in time
- **Audit Trail**: Perfect compliance and debugging

---

## 🏗️ **Implementation Strategy**

**Build Order (4 Components):**

1. **Event Types** (`types/events.ts`) ← COMPLETED
2. **Event Store** (`lib/event-store.ts`) ← NEXT
3. **Database Schema** (`prisma/schema.prisma`)
4. **Event Handlers** (`lib/event-handlers.ts`)

**Why This Order:**
- Types first = TypeScript catches errors early
- Store second = Core storage functionality
- Schema third = Database infrastructure
- Handlers last = Business logic using everything above

---

## 📝 **File 1: Event Types (`types/events.ts`)**

### **What We Built:**

**Base Types:**
```typescript
export type EventId = string        // Unique identifier for each event
export type StreamId = string       // Groups related events (all events for Task #123)
export type UserId = string         // User who triggered the event
```

**Why These Types:**
- **EventId**: Every event needs unique identification
- **StreamId**: Groups all events for one entity (task/project)
- **UserId**: Critical for audit trails and permissions

**Base Event Interface:**
```typescript
export interface BaseEvent {
  id: EventId                        // Unique event identifier
  streamId: StreamId                 // Which "stream" this event belongs to
  type: string                       // Event type (TaskCreated, TaskAssigned, etc.)
  data: Record<string, any>          // The actual event data (varies by type)
  metadata: EventMetadata            // Who, when, why information
  timestamp: Date                    // When this event happened
  version: number                    // Event version in the stream (1, 2, 3...)
}
```

**Why This Structure:**
- **StreamId**: Groups all events for one task/project
- **Version**: Handles concurrency (two people editing same task)
- **Metadata**: Essential for enterprise audit requirements
- **Type**: Enables type-safe event handling

**Task Event Example:**
```typescript
export interface TaskCreatedEvent extends BaseEvent {
  type: 'TaskCreated'                // Exact string for type safety
  data: {
    taskId: TaskId
    projectId: ProjectId
    title: string
    priority: 'low' | 'medium' | 'high' | 'urgent'  // Only these 4 values
    status: 'todo' | 'in_progress' | 'review' | 'done'
    // ... other task properties
  }
}
```

**Why Specific Event Types:**
- **Type Safety**: TypeScript prevents wrong data in events
- **Validation**: Only valid status/priority values allowed
- **Documentation**: Code is self-documenting
- **Refactoring**: Easy to change event structure safely

---

## 🤔 **Understanding Check**

**Key Concepts Learned:**

1. **Event Sourcing** stores history, not current state
2. **BaseEvent** structure provides consistency across all events
3. **StreamId** groups related events together
4. **Version** handles concurrent updates
5. **TypeScript interfaces** provide type safety and documentation

---

## 🔍 **CLARIFICATION: StreamId vs TaskId**

**Key Question:** *"Why don't we name it TaskId instead of StreamId in the database?"*

### **StreamId = Generic Event Sourcing Term**

**For Different Entity Types:**
```typescript
// Task events - StreamId equals TaskId
{ streamId: "task-123", type: "TaskCreated", data: { taskId: "task-123" } }

// Project events - StreamId equals ProjectId  
{ streamId: "project-456", type: "ProjectCreated", data: { projectId: "project-456" } }

// User events - StreamId equals UserId
{ streamId: "user-789", type: "UserCreated", data: { userId: "user-789" } }
```

### **Why Generic "StreamId"?**

**1. One Database Table for All Entities:**
```sql
CREATE TABLE events (
  id VARCHAR,
  stream_id VARCHAR,    -- Could be TaskId, ProjectId, UserId, etc.
  type VARCHAR,
  data JSON
);
```

**2. Generic Event Store Functions:**
```typescript
// Same function works for ANY entity
eventStore.readStream("task-123")     // Get all task events
eventStore.readStream("project-456")  // Get all project events  
eventStore.readStream("user-789")     // Get all user events
```

**3. Architectural Flexibility:**
- One Event Store handles all entity types
- Same database indexes work for all streams
- Same queries work for any entity

### **In Practice:**
- **StreamId** = architectural concept (generic)
- **TaskId** = business concept (specific to tasks)  
- For task events: `streamId = taskId`

---

**Next Step:** Verify understanding before building Event Store implementation.
