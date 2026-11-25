# The glass bead game: turning a parody idea into a plan

This is how the person who made this kit comes up with videos. It happens **before** Claude Code and costs nothing: a
conversation with ChatGPT that ends in a planning document, which you then hand to Claude.

You don't have to work this way. A song, a star and the original video are enough to start (see the README). Use this
when the idea is a mash-up and you want it fully worked out first.

## What the game is

The name comes from Hermann Hesse's novel *The Glass Bead Game*, where players take pieces of culture that have nothing
to do with each other (a piece of music, a mathematical proof, a line of philosophy) and find the relationships between
them, until something new appears that neither piece contained.

For a parody video it means this: **don't swap characters, translate the whole world.** Take one work and map it onto
another so that the relationships survive, not just the faces.

The idea got its name from a Sonic the Hedgehog remake of Rob Zombie's "Dragula" video. It began as one joke: the song
is about a fast car, and Sonic runs fast, so Sonic replaces the car. But remaking the actual video forced a harder
question for every shot: *which Sonic character stands where this person stands in the original?* Once that was
answered, connections nobody planned kept turning up: both worlds are full of machines, mutants, 1990s attitude and
recycled old imagery. The mapping kept working after the joke was over. That feeling is the game.

## Three levels of parody

| Level | What it is | Example |
| --- | --- | --- |
| Weak | Character X sings song Y. One thing added to another. | A cartoon character sings a famous rock song. |
| Good | Find something in one work that has a real counterpart in the other. | Sonic runs instead of driving the car. |
| The game | Translate the whole system, and discover something neither work had by itself. | Every role, place and symbol in the video has a counterpart, and new parallels show up while you make it. |

The difference is the questions you ask. For a Kendrick Lamar video set in SpongeBob's world, "Plankton is Kendrick"
is only the first move. The game is:

- What is Compton in Bikini Bottom?
- Who is his family?
- Who is the owl?
- What counts as street credibility underwater?
- Which real places from the show carry the right meaning?

Nobody is saying the pet snail literally is an owl. He stands in the same place in the translated world.

## The test for a strong idea

**After the first obvious joke, look for five more connections you didn't plan.** If they come easily, the idea is
strong. If the first joke is all there is, it's a weak one, however funny the first joke is.

A second check: follow the same step in both worlds and see if you land in the same place. In the original, the
singer gets in his car and goes impossibly fast. In the translation, Sonic starts running and goes impossibly fast.
Both paths end at "a cool lead character at absurd speed", so the mapping holds. (Mathematicians call a mapping that
keeps relationships intact a homomorphism. That is a fair description of a good parody.)

## How to play it with ChatGPT

**1. Start with the collision.** Say what you want to combine: the song, who sings it, and the world or story you're
crossing it with. One sentence is fine.

> I have an idea for a Slop Cannon video based on J. G. Ballard's "Crash" using the characters from the movie Cars, and
> the song will be "Crash Into Me" by Dave Matthews Band.

**2. Name the game.** ChatGPT knows it, and saying it sets the kind of answer you get: connections, not a list of
jokes. It can be as casual as this real opening line:

> I'm looking to do more slop cannon videos (playing the glass bead game without realizing it). Usher songs, sung by
> Randy Newman. Or Frank Ocean - Pyramids, not sure yet.

If it only swaps characters, push it: *"Map every major character, place, object and scene of [work A] onto [work B],
keeping the relationships between them, and tell me which connections you found that I didn't ask for."*

**3. Let it research.** Tell it to look up the works: the plot, the characters, the look of the film or video, the
structure of the song. For the example above it read about two dozen pages before writing anything.

**4. Argue with the table.** This is the fun part and where the video gets good. Swap a casting you don't believe. Ask
"what is the equivalent of X?" for everything it skipped. Add what only you know: your own characters, running jokes,
a prop that has to appear.

**5. Run the test.** Ask it straight:

> Does this mapping hold beyond the first joke? List the connections that still work, and the places where it breaks.

**6. Set the tone.** What has worked best: **dead serious. Nobody winks.** The song is performed sincerely, the
camera treats the absurd thing as normal, and there are no punchline inserts. The comedy comes from the collision, not
from anyone noticing it.

**7. Ask for the planning document.** When the mapping feels right, one line is enough:

> please export this as a general project plan so i can feed it to my agent

If what comes back is thin, ask for the parts by name: a one-line logline, the casting table, the look (film style,
colour, lighting), repeating visual motifs, the story in acts, a map of song sections to scenes, the reference images
needed, and a list of things to avoid. Tell it not to reproduce the lyrics.

**8. Hand it to Claude.** Put the file in `projects/<your-video>/brief/`, start Claude Code in the kit folder and say:

> Here's the brief for a new video: projects/<your-video>/brief/<file>. Read it and tell me what you'd change before
> we make reference images.

## The game in motion

`examples/pyramids/conversation.md` is one real conversation, start to finish. These are the moves in it, and they are
the moves in most of them:

1. **Two loose ideas, not a pitch.** "Usher songs sung by Randy Newman, or Frank Ocean's Pyramids, not sure yet."
   ChatGPT sorts them and says why each could work.
2. **Say your half-idea and your problem together.** The song's video is set in a strip club, which SlopCannon won't
   make. The half-idea: Hank and Peggy Hill, with Peggy on the night shift at the Bass Pro Shops Pyramid in Memphis.
3. **The problem becomes the best part.** A real American pyramid replaces the Egyptian one and the Las Vegas one at
   once. As the reply puts it, it "isn't merely a censorship workaround, it's a better bead." When a limit forces a
   substitution, look for the substitute that connects to more things than the original did.
4. **Name the feeling with a third work.** "It's got that Dracula movie 'I've crossed oceans of time to find you'
   quality to it." One line, and the idea gains its emotional engine: a love story that survives thousands of years
   and ends with two people in a sporting-goods store.
5. **Go back to the original video.** "Now I want to incorporate elements from the original video like the part with
   the motorcycle as much as possible." The ride becomes the bridge across time, the bike running out of fuel becomes
   the emotional peak, and the guitarist who appears from nowhere is recast, not cut.
6. **Try another cast.** "I might do it with Steve and Laura... I believe the idea largely translates." A strong
   mapping survives a recast, and the new cast brings its own gifts: a character who canonically built a time machine,
   and an alter ego who can haunt the reflections.
7. **Export.** "Please export this as a general project plan so I can feed it to my agent." The result is in the same
   folder. The video was made from it; `examples/README.md` says what changed and how it turned out.

Notice what did the work: short messages, each adding one thing (a limit, a feeling, a source, a cast). None of them
is a finished pitch.

## What makes a good game

- **One real thread.** The works need one thing in common to start from: a word, a plot shape, a theme. Speed. The
  word "crash". A prison.
- **Map jobs, not scenes.** Ask who does the same job in each story: the lead, the tempter, the one left behind. Don't
  remake the film shot by shot; the characters stay themselves.
- **Commit all the way.** If the tow truck is the cult leader, he is the cult leader in every scene. Half-mapped ideas
  read as random.
- **A feeling under the joke.** The ideas that last have a real emotion holding the pieces together: lost love,
  obsession, loyalty. Find it and say it out loud.
- **Limits are moves.** What you can't show (a strip club, a violent crash, a real brand's logo) is a prompt to find a
  better counterpart, not a reason to drop the idea.
- **Save the obvious joke.** If a character has a catchphrase, use it once, at the very end. Anywhere else it turns
  the video into an ordinary parody.
- **Three collisions.** The strongest ideas clash three ways at once: the **story** (whose plot is this?), the
  **picture** (what does it look like?) and the **sound** (who is singing, and in what voice?).
- **The song stays the boss.** The story has to fit the song's length and its sections. A chorus that comes back three
  times needs something that comes back three times.
- **Cheap is good.** Most first ideas are dumb, and that's fine. Making things quickly is how you find the one where
  everything lines up. An idea you'd never spend six months on can be worth an afternoon.
- **Each video is the next move.** A finished video suggests the next one, and so do the people who watch it ("do X
  next"). Write those down.

## What the document is, and isn't

The planning document is a **starting point, not the plan Claude will fire.** ChatGPT doesn't know SlopCannon's limits
and hasn't heard your version of the song. Expect Claude to:

- re-time every scene against the real audio (the document's times are guesses);
- split long beats into short scenes and cut ones that won't generate well;
- point out anything SlopCannon can't do (on-screen text, violent impacts, more than nine references in a scene);
- ask you about the look before making reference images.

You will also change your own mind once you see pictures. That's normal: in the first example below, the cast,
the singer and the whole visual style changed between the document and the finished video.

Nothing in the document counts as approval. You still approve the reference images, the storyboard, the rights
statement and the exact price, in that order.

## Examples

In `examples/` (read `examples/README.md` first):

- the ChatGPT conversation where this idea got its name;
- one idea growing from "not sure yet" to a project plan in a single conversation, with the plan it produced;
- two more real planning documents made this way, with notes on what the game was and what changed afterwards.
