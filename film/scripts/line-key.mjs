/** What a recording depends on; a changed key means the line must be recorded again. */
export const lineKey = (line) => `${line.voice}|${line.say ?? line.text}`
