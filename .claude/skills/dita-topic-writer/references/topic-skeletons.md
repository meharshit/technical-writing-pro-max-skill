# DITA topic skeletons (starter patterns)

Adapt element sets to your project's DTD/XSD/RNG specialization. These are teaching skeletons, not a full DITA vocabulary.

## Task

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE task PUBLIC "-//OASIS//DTD DITA Task//EN" "task.dtd">
<task id="install-cli" xml:lang="en-us">
  <title>Install the CLI</title>
  <shortdesc>Install the command-line tool on your workstation.</shortdesc>
  <taskbody>
    <prereq>You need Node.js 18 or later.</prereq>
    <context>Use the CLI to initialize project skills.</context>
    <steps>
      <step>
        <cmd>Run <codeph>npm install -g technical-writing-pro-max-cli</codeph>.</cmd>
      </step>
      <step>
        <cmd>Run <codeph>twpm init --ai cursor</codeph> in your project.</cmd>
        <stepresult>Skills appear under <codeph>.cursor/skills</codeph>.</stepresult>
      </step>
    </steps>
    <result>The CLI is installed and project skills are available.</result>
  </taskbody>
</task>
```

## Concept

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE concept PUBLIC "-//OASIS//DTD DITA Concept//EN" "concept.dtd">
<concept id="about-sessions" xml:lang="en-us">
  <title>About sessions</title>
  <shortdesc>A session represents one authenticated recording window.</shortdesc>
  <conbody>
    <p>Create a session before you stream audio.</p>
    <p>When the session ends, the service finalizes artifacts for that window.</p>
  </conbody>
</concept>
```

## Reference

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE reference PUBLIC "-//OASIS//DTD DITA Reference//EN" "reference.dtd">
<reference id="cli-commands" xml:lang="en-us">
  <title>CLI commands</title>
  <shortdesc>Command reference for the TWPM installer.</shortdesc>
  <refbody>
    <section>
      <title>twpm init</title>
      <p>Installs skills into an agent skills folder.</p>
      <simpletable>
        <sthead><stentry>Option</stentry><stentry>Description</stentry></sthead>
        <strow><stentry><codeph>--ai</codeph></stentry><stentry>Target agent</stentry></strow>
      </simpletable>
    </section>
  </refbody>
</reference>
```

## Map fragment

```xml
<map id="cli-guide" title="CLI guide">
  <topicref href="about-sessions.dita"/>
  <topicref href="install-cli.dita"/>
  <topicref href="cli-commands.dita"/>
</map>
```
