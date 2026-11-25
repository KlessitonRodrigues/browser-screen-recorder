## General Instructons

- File convention: <parent_folder>.<file_name>.ts
- Keep agents.md and readme.md to update on change project structure
- Commit small changes using "feat/update/fix/refactor/remove: <short_description>"
- Push commits is always manual
- Use short answers to reduce token usage

### NodeJS

- Use src/config for configuration
- Use src/constants for variables
- Use src/utils for utilitare code
- Declare type on top of file
- Only use typed return when needed
- Function with more than 2 parameters use an object: sum = (params: sumParams) => {}

### React

- Use src/components/common for commom features
- Use src/components/<products> for section related features
- Use design/daisyui.png to check the page and components style
- Use design/<page>-page.png to check page style
- Use "yarn to-png" to update design png files

### AWS

- Use src/lib/<s3> for aws resources
- AWS resources names is on contants/resources.ts: { apiGateway: "${stackName}-api-gateway"}

## Files

<!-- Update with current file paths -->

```
.
├── README.md                  # Project README (submodule instructions)
├── AGENTS.md                  # This file
├── design.svg                 # Design System
├── scripts/
│   └── scripts.design-to-png.mjs  # Renders hooked SVG pages to PNG with design system
├── package.json               # Root package manifest
├── tsconfig.json              # TypeScript configuration
├── .prettierrc                # Prettier configuration
├── .gitignore                 # Git ignore rules
└── yarn.lock                  # Lockfile
```

## Project Intructions

<!-- add more instruction below -->
