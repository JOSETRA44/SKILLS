# Gemini CLI Skills Repository

This repository contains a collection of custom skills for the Gemini CLI.

## Available Skills

* critical-prompt-refiner: Refines user prompts, challenges proposed solutions, and searches for alternative architectures using critical thinking models.

## Installation

An installation script is provided to easily install all skills in this repository. Ensure you have Node.js installed.

To install all skills at the user level (available across all workspaces):

    node install.js

To install all skills locally in the current workspace only:

    node install.js --workspace

After installation, remember to run the following command inside your interactive Gemini CLI session to apply the changes:

    /skills reload
