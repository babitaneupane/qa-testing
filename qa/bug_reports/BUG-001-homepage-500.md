# BUG-001 — Homepage returns 500 under high load

Severity: Critical
Status: Open
Environment: Staging (staging.example.com)

Summary
-------
The homepage intermittently returns HTTP 500 when under heavy load during peak traffic.

Steps to Reproduce
------------------
1. Use a load testing tool to send 500 concurrent requests to the homepage.
2. Observe that some requests return a 500 status code instead of 200.

Actual Result
-------------
- A percentage of requests intermittently return a 500 server error.

Expected Result
---------------
- All requests should return a 200 OK and render the homepage correctly.

Screenshots / Logs
------------------
- Attach server logs showing stack traces, timestamps, and request IDs.

Triage Notes
------------
- Potential causes: resource exhaustion, unhandled exception, or race condition in server-side rendering.
- Priority: investigate immediately with backend team and add rate limiting or queueing as interim mitigation.
