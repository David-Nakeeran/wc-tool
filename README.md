# wc-tool

A simple command-line tool built with Node.js that recreates some of the functionality of the Unix `wc` command.

I built this as part of the Coding Challenges `wc` challenge to get a better understanding of how command line tools work, including command line arguments, file input, standard input and Unix pipes.

## Features

### Count bytes

```bash
wc-tool -c test.txt
```

### Count lines

```bash
wc-tool -l test.txt
```

### Count words

```bash
wc-tool -w test.txt
```

### Count characters

```bash
wc-tool -m test.txt
```

### Default output

Running the command without an option returns the line, word and byte counts:

```bash
wc-tool test.txt
```

Example output:

```text
7145 58164 342190 test.txt
```

### Standard input

The tool also supports reading from standard input:

```bash
cat test.txt | wc-tool -l
```

Example output:

```text
7145
```

## Running locally

Clone the repository and install the dependencies:

```bash
npm install
```

Create a local executable link:

```bash
npm link
```

You can then run the tool using:

```bash
wc-tool -l test.txt
```

## What I learned

While building this I worked with:

- Node.js file APIs
- Command-line arguments
- Regular expressions
- Executable Node.js scripts
- Standard input
- Unix pipes

The stdin part was particularly useful as I hadn't worked with piped input before and had to understand how data is received through a Node.js readable stream.

## Challenge

Built as part of the Coding Challenges "Build Your Own wc Tool" challenge.
