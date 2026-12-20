#!/usr/bin/env -S node -C @makenew/tsmodule:src

import landlubber from 'landlubber'

import * as todo from './todo.ts'

const commands = [todo]

await landlubber(commands).parse()
