#!/usr/bin/env -S node --conditions=src

import landlubber from 'landlubber'

import * as todo from './todo.ts'

const commands = [todo]

await landlubber(commands).parse()
