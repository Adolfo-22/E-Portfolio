# Cindy Pearl E. Gonzaga’s Teaching E-Portfolio

Open **index.html** in a modern browser. Keep it beside **style.css**, **portfolio-data.js**, **script.js**, and the **assets** and **img** folders. There is no installation, server, or build step. The optional Google Fonts stylesheet supplies Libre Baskerville and Source Sans 3 when online. Offline, the browser uses local serif and sans-serif fonts.

## Find a section

- Select a sidebar link or open the menu on a smaller screen. The panel icon collapses the desktop sidebar. Select **PPST Domains** for the overview or its arrow for the seven links.
- **Explore My Portfolio** opens the numbered table of contents. A link such as `index.html#domain-5` opens one section directly. Browser Back and Forward work across sections.
- Select the magnifying glass, press `/`, or use Ctrl/Command + K to search. Try “Heograpiya” or “fairness”. Use the arrow keys and Enter to open a result. Escape closes a dialog or the mobile menu.
- The sun or moon switches themes. A fresh visit defaults to dark mode. Preference storage depends on browser settings for local files.
- **Print Entire Portfolio** prepares all 30 views, including the detail pages. Choose Save as PDF in the print dialog for a combined copy. Attached PDF files remain separate documents. Check the print preview after editing long passages or adding images.

## Edit the academic content

Make a backup, then open **portfolio-data.js** in VS Code. Save as UTF-8 and refresh the browser. This file contains all portfolio content and media settings. The design and navigation logic are separate.

| Area | Setting |
| --- | --- |
| Names, school, course, observation dates and teacher | `student` |
| Title, welcome, short introduction, quote and overview cards | `cover` |
| Navigation labels and main headings | `groups` |
| Acknowledgement, prayer, creed, philosophy, introduction and final reflection | `texts` |
| Philosophy highlights and CV | `values` and `cv` |
| Classroom documentation and areas of focus | `introduction` |
| Reading metadata, sources and personal responses | `readings` |
| Weekly journal dates, topics, activities, experiences and reflections | `journals` |
| PPST themes, experiences, artifacts and reflections | `domains` |

Keep the existing section IDs and order. Replace an empty array such as `reflection: []` with the full text, one paragraph per quoted string.

```js
reflection: [
  "Paste the first complete paragraph here.",
  "Paste the next complete paragraph here."
],
```

Keep commas between entries. If a paragraph contains straight double quotes, escape them as `\"` or use typographic quotation marks. Text is displayed literally. There is no need for HTML. A blank array keeps the labeled placeholder. Use the same pattern for reading summaries and reflections. Leave unconfirmed dates, author names, personal information, and achievements empty. The editable cover introduction and short domain descriptions are based on the supplied outline.

The CV uses `student.name` and the `cv` object. Edit `profile`, `skills`, `education`, `experience`, and `outputs` to revise it. Blank contact fields stay hidden. The optional `training` and `references` lists appear when filled in. Review `cv.contact` before publishing and remove any details you want to keep private.

## Add files

Copy the real file to the indicated folder, then set its **file name** in the matching data entry. The helpers add the folder path. Use exact spelling and capitalization, including extensions. Use JPG, PNG, WebP or another browser-readable image format. Use a PDF for documents. Adding files to a folder alone does not register them.

| Item | Folder | Change in portfolio-data.js |
| --- | --- | --- |
| Portrait | `img/logo/` | Replace `logo.jpg` or set `student.portrait.image` to the new file name. The cover, sidebar, and closing view share it. The CV has no portrait on screen or in print. |
| University and college logos | `assets/logos/` | Set `universityLogo` and `collegeLogo` → `image` separately. |
| Certificate | `assets/certificates/` | Set `certificate.image`, `certificate.pdf`, or both. The main controls prefer PDF when both are available. |
| Professional reading | `assets/professional-readings/reading-1/` through `reading-5/` | Set `pdf` in the matching `readingFile(number, { pdf: '' })`. The publisher link works independently. |
| Introduction gallery | `assets/journals/` | Set the image in `introduction.gallery`. |
| Domain artifacts and documentation | `assets/evidence/domain-1/` through `domain-7/` | Use the domain number passed to `evidence`. Shared files have named entries above `journals`. |

Weekly Journals are text-only. The classroom photo in `assets/journals/` belongs to the Introduction.

Every asset supports a title, `description`, `image`, `pdf`, `caption`, and `alt`. The title is the second argument. Leave unused file names empty. Add more entries to a gallery or artifacts array with commas between them. Domain 5 uses `assets/evidence/domain-5/module-2.pdf` as its only attachment. Its `before` and `after` entries display the original and revised assessment questions from PDF pages 6 and 8. If you replace the PDF, update the two PNG previews, page numbers, and question text to match.

Each PPST `artifacts` row pairs an evidence file with a sentence explaining its relevance to that domain. The same file can have different explanations in several domains. Domains 1 through 4 each include a classroom photo; Domain 6's gallery includes classroom observation and professional-engagement photos in `assets/evidence/domain-6/`. An empty `artifacts` list hides the table and leaves the documentation gallery in place. Add `image` or `pdf` to the file definition to display its attachment below the table. Each domain’s `gallery` holds the separate documentation and caption.

Select an image to enlarge it. Use the arrow controls to move through the available images, plus and minus to zoom, and the percentage to reset. Press Escape to close. PDF preview depends on your browser’s PDF viewer. Use the open or download link when the browser cannot show a document inline. When opened directly from disk, Chrome can display a file in a separate tab instead of saving it automatically. Use the viewer’s Download control or Ctrl/Command + S in that tab. If a file is unavailable, check the folder number, capitalization, extension, and browser PDF settings, then refresh.

## Publish

Review every public file and remove private contact details, signatures, student identifiers, and any material you do not have permission to publish. Files in the deployed folder can be public even if they are not linked on a page. Only include reading PDFs you are allowed to distribute.

- **GitHub Pages** — Put the site files and populated asset folders at the repository root. Select the branch and root folder as the Pages publishing source. Empty directories are omitted by Git until you add real files.
- **Netlify** — Deploy the folder containing index.html as a static site. For a connected repository, use the repository root as the publish directory and leave the build command empty.

Open the published address and check a direct link such as `#journal-1`, one image, one available PDF, and the mobile menu. Preserve the same relative folder structure with each update.
