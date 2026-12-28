# Build with a chain of skills

This pattern splits a new feature into small skills for a Java project with layers.

1. Make one skill for each step: use case, domain, persistence, REST, tests and messaging.
2. Make one more skill, "New Feature", that runs the steps in this order.
3. Add a hook that formats the code, stops forbidden imports, and runs the tests of the changed modules. Keep the forbidden imports in a text file.
4. Let the build agent write missing tests, also for edge cases.
5. When you want test-driven development, write the tests in a separate context. In one context, the agent writes tests that fit the code it already has in mind.

[Back to guides](README.md)
