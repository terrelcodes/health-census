# Healthcare Census retrospective

I have a hard time understanding the value of this project:

1. It is a totally implausible application.
2. Vanilla JavaScript is a bad tool for the job.
3. The "report" is poorly formatted, poorly designed, and poorly executed.
4. There was no instruction or challenge: just "do this", then "do this", and "this is why".
5. The code presented teaches bad habits. (e.g. liberal use of global vars, liberal use of `.innerHTML` with no sanitization, bare inputs with no enclosing form, access form elements by id instead of by name with FormData, lame names for files that creates an ugly url space...)

On one level I can understand it. The web *used to be* this hard. But even 25 years ago people used PHP (a passable templating language) for this stuff—never raw client-side javascript. I don't think this code would have even worked in browsers that far back.

I would rather build another TODO app than this.

I had some nits to pick with Scrimba's pedagogy, but this is *so* much worse.
