# Cinatra Project Management Skill

This skill tells the Project Manager agent how to follow a Cinatra project template. The template defines the tasks, who does the work, when tasks can start and which decisions need a person.

**Install** `@cinatra-ai/project-management-skill` in your Cinatra instance.

**Usage**  
An extension that depends on this skill supplies it during a run. The project flow provides the template text, the project reference and the name of the agent that manages the project tool.

**Configuration**  
The skill has no settings or credentials.

**Development**  
Edit the instructions in [skills/project-management/SKILL.md](skills/project-management/SKILL.md). The package manifest is in `package.json`.

**Troubleshooting**  
If the initial check stops the run, read the first error it reports. If a task agent is missing, check that the exact package named in the template is installed and published.

## Works with

- Cinatra Project Manager agent
- Any extension that declares this package as a skill dependency

## Capabilities

- Check the project template and assigned agents before work starts
- Ask the project tool’s agent to read and update work items
- Start assigned agents when the schedule, dependencies and approvals allow it
- Leave checkpoints and approval decisions to people
- Report failed or refused work
