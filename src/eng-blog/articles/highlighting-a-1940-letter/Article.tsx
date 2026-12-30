import { useState } from 'react'
import { ExternalLink } from '../../../story/ExternalLink'
import { chapterHref } from '../../../story/model'
import { Scan } from '../../../story/Scan'
import { Code } from '../../parts'
import { Barcode } from './Barcode'
import { EvenSpacing } from './EvenSpacing'
import { InOrder } from './InOrder'
import { PageSteps } from './PageSteps'
import { PeakLab } from './PeakLab'
import { Known } from './Known'
import { pages } from './pages'
import { StepHeading } from './StepHeading'
import type { Step } from './steps'
import './letter-article.css'

const inkCode = `
g = np.asarray(im, dtype=np.float32)
bg = np.asarray(im.filter(ImageFilter.BoxBlur(10)), dtype=np.float32)
ink = np.clip(bg - g, 0, 50)
`

const scoreCode = `
xc = A + B * (C + 0.5)
half = 0.32 * B
lo = np.clip(np.round(xc - half).astype(int), 0, L)
hi = np.clip(np.round(xc + half).astype(int) + 1, 0, L)
val = (cs[hi] - cs[lo]) / np.maximum(hi - lo, 1)
return (val * tw).sum(-1) / max(1, (np.abs(tw) > 0).sum())
`

const storedCode = `
"rowAnchors": [
  [0, 23.5, 124.4, 8.09, -0.1435],
  [1, 52.8, 137.4, 8.204, -0.1445],
  [2, 53.0, 150.0, 8.228, -0.1234],
`

const opening = pages[12].page.sentences.filter(({ id }) => id === 'p12-s37')

export default function Article() {
  const [step, setStep] = useState<Step>('photo')
  return (
    <>
      <p>This site tells the story of a journey using a letter typed in 1940. Each claim in <a href={chapterHref(4)}>a chapter</a> carries a citation, and opening one shows the photographed page with the cited words marked in yellow, so you can check us against the paper.</p>
      <figure className="eng-picture letter-opening">
        <Scan page={pages[12].page} scan={pages[12].scan} sentences={opening} full={false} />
        <figcaption>Page 12, with one sentence marked: “{opening[0].en}”</figcaption>
      </figure>
      <p>To draw that yellow shape, we need to know where the sentence is on the photo, in pixels. There are 18 photographed pages with 759 sentences on them. Each photo is only 750 pixels wide and 1,000 tall, taken at a slight angle, of paper that is creased, stained and no longer flat.</p>
      <p>Page 12 shows the trouble. Its first line climbs about 11 pixels from left to right. Its last line falls about 28. The rows are only 13 or 14 pixels apart, so a level box drawn over the bottom of the page would start on one line and end two lines away.</p>

      <h2>We already know what it says</h2>
      <p>The usual tool for text in a picture is optical character recognition, or OCR: software that looks at shapes and decides which letters they are. We tried one, Tesseract. On these small photos it found only about half the typed lines.</p>
      <p>The first plan after that was to measure each page by hand: one left margin, one line height, one character width and one tilt. A single tilt can’t describe page 12, though, where the tilt changes on the way down.</p>
      <p>But the letter had already been transcribed, line by line, exactly as typed. Nothing has to read the page. We only have to find where text we know is sitting, which is a much smaller question.</p>
      <p>The typewriter helps too. It moves the paper by the same amount for every key, so an “i” takes as much room as an “m”. If we know where a line starts and how wide one character is, we can work out where its 40th character is by multiplying.</p>
      <EvenSpacing />
      <p>So the job comes down to finding the rows, deciding which line of text each one is, and finding each line’s left edge and character width.</p>
      <p>A Python script does this once for each page and saves the result. Here is the whole process on two real pages, in seven steps. Try it first for the overall idea. The rest of the article then takes steps 2 to 7 one at a time, each in a section with the step’s number.</p>
      <p>Most of the steps are established techniques, several of them decades old and from quite different fields. What’s particular to this letter is how they’re combined, and what we changed to suit it. Steps 2 to 6 each end with a note on both, with the usual names in case you want to read further.</p>
      <PageSteps step={step} onStep={setStep} />

      <StepHeading step="ink" onShow={setStep}>Leaving only the ink</StepHeading>
      <p>Before looking for any rows, the script cleans up the photo. Every later step works on the cleaned copy, so that a stain isn’t mistaken for typing. We can’t simply call every dark pixel ink. A shadow in one corner can be darker than a faint letter in another. What makes a letter stand out is being darker than the paper right beside it.</p>
      <p>So the script makes a blurred copy of the photo, in which each pixel becomes the average of a 21-pixel square around it. Letters are thin, so they nearly vanish in the average. Stains and shadows are broad, so they stay. Subtracting the photo from its blurred copy cancels everything the two have in common and leaves the typing.</p>
      <p>The wooden table around the page has a grain that would count as ink too, so the script ignores everything as dark as the table. That costs us something: the deepest shadows at the bottom of pages 12 and 20 are just as dark, and some of the typing in them is ignored as well. The later steps have to manage with the rest.</p>
      <Code file="scripts/calibrate-letter.py">{inkCode}</Code>
      <Known name={<ExternalLink href="https://en.wikipedia.org/wiki/Thresholding_(image_processing)">Local, or adaptive, thresholding</ExternalLink>}
        ours="Thresholding usually makes each pixel either black or white. We keep how much darker it is than its surroundings, up to a limit, so a faint letter still counts for something. We also leave out the table.">
        Judging each pixel against its own neighborhood, not one cutoff for the whole picture, is a common way to pull text out of an unevenly lit scan.
      </Known>

      <StepHeading step="peaks" onShow={setStep}>Finding rows by adding up ink</StepHeading>
      <p>Imagine a level page, and take a slice of it one pixel high, all the way across. Add up the ink in the slice. If it runs through a line of typing, it crosses dozens of letters and the total is large. If it runs through the space between two lines, the total is close to nothing.</p>
      <p>Do that at every height and draw the totals as a curve down the side of the page. Each line of typing makes a bump. The top of the bump is a peak, and its height on the page is the middle of that line. We have found the rows without reading a letter.</p>
      <PeakLab />
      <p>Tilting the sheet shows why the script can’t add up whole rows of a photo. A level slice now runs through the end of one line, a space, and the start of the next, so every height gets a share of ink and the bumps run together. On page 12, where the last line falls 28 pixels and the rows are 13 or 14 apart, one slice can cross three lines.</p>
      <p>Over a short distance, though, a tilted line is nearly level. So the script cuts the page into strips 24 pixels wide, about three characters, each overlapping the next by half, and adds up the ink in each strip separately. Every strip gets its own curve, with a clear peak at each row it crosses.</p>
      <p>Letters are uneven, so a raw curve has several small tips on one bump. The script smooths each curve a little to merge them, and ignores any peak below about a fifth of the height of a well-inked row. What’s left on page 12 is a cloud of dots, most of them on typing.</p>
      <Known name={<ExternalLink href="https://arxiv.org/abs/0704.1267">Projection profiles</ExternalLink>}
        ours="Very little. We chose the strip width and the smoothing to suit this typewriter and the size of these photos.">
        Adding up ink to find lines of text is a standard tool in document scanning, and so is doing it in strips when the lines aren’t level.
      </Known>

      <StepHeading step="links" onShow={setStep}>Following rows that aren’t straight</StepHeading>
      <p>A peak says that there is typing at one height in one strip. To get a row, the script links peaks across the page. From each peak it looks in the next strip for one at about the same height, continuing in the direction the last few were heading. It allows a miss of less than 3 pixels, far less than the space between rows, so a link follows its own row up, down or around a bend. Edges and folds in the paper make links too, but their ink is unbroken where typing is broken up by letters and spaces, so they can be told apart and dropped.</p>
      <p>A faint row may have only a few good peaks. The script fits one smooth, gently bending surface to all the peaks on the page, so a faint row can borrow its shape from its neighbors.</p>
      <Known name={<ExternalLink href="https://en.wikipedia.org/wiki/Least_squares">Least-squares fitting</ExternalLink>}
        ours="We fit the whole page at once instead of one curve per row, because its rows bend together with the paper. Peaks that sit far from the fit are dropped and it is done again, so stray marks don’t pull it.">
        Drawing the smooth curve that passes closest to a set of scattered points is one of the oldest tools in statistics.
      </Known>

      <StepHeading step="lines" onShow={setStep}>Which row is which line?</StepHeading>
      <p>Now we have rows on the photo and lines in the transcription. The obvious way to pair them is to count: first row, first line; second row, second line. But if one faint row is missed, every row after it gets the wrong text.</p>
      <p>The order is still reliable, because rows never swap places. So the script looks for the best pairing that keeps the order and is allowed to leave out a row or a line. It gives each possible pairing a cost. Leaving something out costs a little. So does a gap between rows that doesn’t suit the lines given to them, or a row that starts or stops where its line shouldn’t. The cheapest pairing wins.</p>
      <InOrder />
      <p>There are far too many possible pairings to try one at a time, so the script uses dynamic programming. It works down from the top, keeping the cheapest way to end at each row and line, and builds the cheapest way to pair ten rows out of the results it has already saved for nine or fewer.</p>
      <Known name={<ExternalLink href="https://en.wikipedia.org/wiki/Sequence_alignment">Sequence alignment</ExternalLink>}
        ours="Our two sequences are different kinds of thing, rows of ink and lines of text. There are no matching letters to compare, so the cost comes from the spacing between rows and from where each one starts and stops.">
        Biologists use it to line up two strands of DNA in which some letters may be missing. The best-known version, the Needleman–Wunsch algorithm, was published in 1970 and also uses dynamic programming.
      </Known>

      <StepHeading step="letters" onShow={setStep}>Reading a line like a barcode</StepHeading>
      <p>We know which text is on each row, but not where on the row it starts. Look only at letters and spaces, and forget which letters they are. A typed line becomes a row of bars and gaps, one bar per word, and few lines have quite the same pattern.</p>
      <p>The script lays this pattern over the row’s ink and gives it a score. Ink under a letter raises the score, and ink under a space lowers it. Then it slides the pattern sideways and stretches it a little, scoring each position, and keeps the best.</p>
      <Barcode />
      <p>The score at the true position stands well above the rest because all the words have to line up at once. The two sliders also correct different mistakes. A wrong left edge moves the whole line by the same amount, while a wrong character width does little at the start and adds up along the line: an error of a tenth of a pixel is 7 pixels by the 70th character, nearly a whole letter.</p>
      <Code file="scripts/calibrate-letter.py">{scoreCode}</Code>
      <p>In the code, <code>A</code> and <code>B</code> are the left edges and character widths to try, <code>val</code> is the average ink in each character’s space, and <code>tw</code> is the pattern. The demo uses the same scoring, on the same ink. It leaves out one thing: the script also prefers a left edge and width close to those of the lines around it, which steadies short lines that have few gaps to match.</p>
      <Known name={<ExternalLink href="https://en.wikipedia.org/wiki/Template_matching">Template matching</ExternalLink>}
        ours="The pattern usually comes from a picture of the thing. We make ours from the transcription, using only which places hold a letter and which hold a space. That is enough because the typewriter spaces them evenly.">
        Sliding a small pattern across a picture and scoring every position is a standard way to find something whose appearance you know.
      </Known>

      <StepHeading step="sentences" onShow={setStep}>From five numbers to a highlight</StepHeading>
      <p>What the site keeps for each line is its number, its left edge, its height on the page, its character width, and how far it rises or falls per character.</p>
      <Code file="src/letter/pages/page-12.json">{storedCode}</Code>
      <p>Each sentence is stored as a starting line and column and an ending line and column. When you open a citation, the browser multiplies columns by character width and draws one slanted box for each line the sentence touches. No highlight is saved as a picture or a list of corners, so correcting a line’s five numbers corrects every sentence on it.</p>

      <h2>Putting the pieces together</h2>
      <p>The whole problem has a name too: transcript alignment, matching a text you already have to a picture of it. Researchers have worked on it for years, mostly for old handwriting, where words vary in width and it’s hard to tell where one ends. We aren’t the first to do it without recognizing any letters, either. <ExternalLink href="https://www.let.rug.nl/nerbonne/papers/zinger-etal-spie-2009.pdf">A 2009 paper</ExternalLink> on handwritten Dutch government records placed words by how long each should be compared with the rest of its line, and got 69% of them exactly right.</p>
      <p>Our version is narrower. It relies on even typewriter spacing and on a transcription that keeps every line break and space, and it would be little use on a handwritten page or a printed book. In return it’s one script, with no trained model behind it, and it can place a sentence that starts halfway along a line without having to find each word first.</p>

      <h2>Checking for a mistake that looks right</h2>
      <p>The easiest check is to measure whether each row’s stored center runs through the middle of some ink. On the pages the script fitted, the typical distance is about half a pixel. That sounds convincing, but it misses the worst mistake. A highlight one line too high also runs through the middle of some ink. It’s just the wrong ink.</p>
      <p>We tried it. We moved the stored rows of five pages (1, 3, 12, 14 and 20) by exactly one line and ran the check again. The typical distance stayed at about half a pixel on every one.</p>
      <p>So the checker also looks at places that should be blank: the indent at the start of a paragraph, and the space after a short last line. If the rows are off by one, some of those places have typing in them. This test raised an alarm on all five shifted pages. It can only work where a page has blanks, and on page 20, where nearly every line runs to the edge of the photo, it caught a single line. That’s why the last check is still a person looking at every highlight drawn over its page.</p>

      <h2>What the script couldn’t do</h2>
      <p>Page 20’s bottom corner curls. When we run the script there without help, the last six lines land about a row too high. Eleven rows on that page were therefore placed by hand, by reading each one’s center line off the photo. The script still finds their left edges and character widths. One row on page 9 has the same kind of hint, because it tilts less than the rows around it.</p>
      <p>Page 8 had been measured by hand before the script existed. Running the script on it is a good lesson: the typical distance to the ink improves, from 1.5 pixels to 0.5, and the rows are all about one line too high. The script had taken a stain above the first line for typing. The blank test didn’t catch it, and the checker flagged only the row on the stain. We kept the hand measurements.</p>
      <p>Some flaws remain. On page 16, two rows run into each other at a crease and their highlights overlap. Each highlight is straight, so where the paper bows it can be 2 or 3 pixels off at the ends of a line. And where the transcription has a gap nobody could read in the middle of a line, we can’t count characters past it, so the whole line is marked.</p>
      <p>The full script is <ExternalLink href="https://github.com/snowbillr/before-he-was-fred/blob/main/scripts/calibrate-letter.py">on GitHub</ExternalLink>, and so is <ExternalLink href="https://github.com/snowbillr/before-he-was-fred/blob/main/scripts/check-letter-calibration.py">the checker</ExternalLink>.</p>
    </>
  )
}
