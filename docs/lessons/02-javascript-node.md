# Lesson 2: JavaScript, Node.js, and npm

## Purpose

Run a small program before introducing server frameworks. Application code will use TypeScript later. These JavaScript files are isolated learning exercises, not the authentication implementation.

Node.js runs JavaScript outside the browser. npm runs project scripts and manages packages. TypeScript adds type checking to JavaScript; we will introduce it next. Express will later handle HTTP requests. None of these is a database.

## Historical example files

- backend/package.json: project metadata and named commands. private prevents accidental npm publication; it does not control GitHub visibility. type: module enables import/export syntax in .js files.
- backend/learning/demo-user.js: exports a function returning sample data.
- backend/learning/02-basics.js: imports that function, calls it, and prints the results.

That initial checkpoint had no server; the current application does. Use README for setup.

## Translate from Python

| Python concept | JavaScript example                                | Meaning                                                                 |
| -------------- | ------------------------------------------------- | ----------------------------------------------------------------------- |
| assignment     | const user = ...                                  | Bind a name; const prevents reassignment, but does not freeze an object |
| dictionary     | { name: 'Alliance', role: 'USER' }                | An object with named properties                                         |
| function       | function describeUser(user) { ... }               | Reusable behavior                                                       |
| None           | null                                              | An explicit absent value                                                |
| f-string       | `${user.name} has the ${user.role} role.`         | Template string, delimited by backticks                                 |
| module import  | import { findDemoUserById } from './demo-user.js' | Import a named export                                                   |

JavaScript uses braces for blocks. === compares without automatic type conversion. Object properties can be read with user.name. Return exits a function and provides its result.

## Understand async and await

An async function always returns a Promise, representing an eventual result or failure. await obtains its fulfilled value or throws its rejection. It does not block the whole Node process while waiting for asynchronous I/O.

Our sample function performs no real I/O; async is included to demonstrate the calling pattern a database operation will use later. Here await is at the top level, which is supported in an ES module. Inside a regular function, await requires making that function async.

## Trace the flow

1. Node loads the entry file and its imported module.
2. findDemoUserById receives a sample id.
3. It resolves to the matching sample object or null.
4. describeUser converts that result to a message.
5. console.log writes the message to the terminal.

This is local function flow, not an HTTP request. A future Express controller will receive a request and invoke a service in a similar sequence.

## Current exercise

The initial standalone scripts were removed to keep the submission focused. Instead read backend/src/auth.ts. Identify an imported function, an object, a null check, an async call and a return value; compare with Python. Do not create throwaway application files.

Node executes JavaScript; npm manages commands/dependencies; TypeScript checks types. Await obtains a Promise result or throws a rejection without blocking all unrelated I/O. Objects resemble dictionaries but have reference/mutation differences.

Questions: What does const prevent? Why await a database function? Why does a compiler check not prove network JSON has the promised shape?
