---
name: seedance-task-retrieval
description: Retrieve an existing Seedance video job by its original task ID and confirm whether its video is ready.
---

# Seedance Task Retrieval

**Verification tier** — Documentation checked against the Ace Data Cloud task API. The example includes local test data for the response states.

## When to use it

Use this when a Seedance submission has already returned a task ID and an operator wants to resume after a disconnect, check progress, or retrieve the delivered clip. Copy the top-level `task_id` from the original creation response. Keep the ID in the workspace that owns the job.

## Request

Send a JSON POST to `https://api.acedata.cloud/seedance/tasks` with the operating application's API credential in the Authorization header. The credential needs access to the existing task and the lookup route.

```json
{
  "action": "retrieve",
  "id": "9777f36b-4f44-47ff-962d-45cd2f7aeaa8"
}
```

The identifier above is an example. For actual recovery, substitute the ID returned by the original submission. Use `retrieve_batch` when intentionally querying multiple recorded IDs, with `ids` containing your authorized jobs.

## Read the response

- When `finished_at` is absent or empty, retain the original ID and check again within the operator's polling window.
- When the task finishes and `response.success` is false, retain the failure details and review the job before requesting a replacement.
- When `response.success` is true and `response.data.status` is `succeeded`, locate the video at `response.data.video_url` or `response.data.content.video_url`, then open it in the authorized client.
- If a success response lacks a video URL, keep the job available for investigation and leave delivery pending.
- When a lookup returns HTTP 429 or a temporary server error, use the provider's retry timing for the same ID. Record the last observed status when the polling deadline expires.

## Run the example

The [Python example](examples/retrieve_seedance_task.py) performs one lookup and reports the state without printing the full response. Set `ACEDATACLOUD_API_TOKEN` in the local process environment before making an authenticated lookup.

```sh
python3 examples/retrieve_seedance_task.py --self-test
python3 examples/retrieve_seedance_task.py --task-id "$SEEDANCE_TASK_ID"
```

For a LangGraph workflow, persist the original ID in graph state and schedule the next lookup from the polling node. Store a successful asset only after checking it. Keep the original submission node separate so recovering an interrupted workflow cannot create a second video job.

## Sources

- [Seedance task API](https://docs.acedata.cloud/en/guides/seedance/seedance_tasks)
- [Seedance video API](https://docs.acedata.cloud/en/guides/seedance/seedance_videos)

Ace Data Cloud publishes these API references and contributed this example.
