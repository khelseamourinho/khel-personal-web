# Requirements Document

## Introduction

Personal website for Khelsea Mourinho Sihotang (Informatics student, semester 4) at `khelsea.my.id`. Visitors are the general public arriving from social media on mobile phones (for example the Instagram bio link) and HR/recruiters for internships or jobs.

The site is a single static page with a sticky navbar that scrolls to sections: Home, About, Skills, Portfolio, and Contact. A separate CV preview page opens in a new tab. The site follows the KISS principle: static output, no runtime database, no custom admin dashboard, no contact form, and no heavy animation.

The five main criteria are: fast load, ready for dozens to hundreds of images, light on the visitor's device, responsive on every screen size, and easy local data management (add, edit, delete).

Content is stored in JSON files in Git. Large images and the CV are stored in Cloudflare R2 and served from a configurable CDN base URL. An optional GitHub contribution graph is served by a Cloudflare Worker and is built last.

Work is delivered one stage at a time. After each stage, progress is recorded in the project documents so a new chat can continue with the same context.

## Glossary

- **Website**: The static personal website served at `khelsea.my.id`.
- **Visitor**: Any person who opens the Website.
- **Owner**: Khelsea Mourinho Sihotang, who manages the content.
- **Navbar**: The navigation bar fixed at the top of the Website.
- **Section**: One of Home, About, Skills, Portfolio, or Contact on the single page.
- **Home Section**: The first Section, containing photo, greeting, role line, short bio, and the CV button.
- **About Section**: The Section containing Experience, Organization, and Education groups.
- **Skills Section**: The Section listing skills as logo plus name.
- **Portfolio Section**: The Section containing the Projects, Certificates, and Awards galleries.
- **Contact Section**: The Section containing the Copy Email button and social links.
- **Gallery**: A list of image items (image plus short description) in one Portfolio category.
- **Gallery Item**: One entry in a Gallery, consisting of an image and a short description.
- **CV Button**: The Home Section button labeled "Preview/Download CV".
- **CV Page**: The separate Website page at `/cv` that shows all CV pages as images.
- **Language Toggle**: The text control "ID | EN" at the top right of the Website.
- **Theme Toggle**: The control that switches between dark and light themes.
- **Localized Text**: A data value in the form `{ "id": "...", "en": "..." }`.
- **UI Term**: A navigation label, section title, button label, or skill name. UI Terms are always in English.
- **Descriptive Text**: Text that explains something, such as greeting, role line, bio, and descriptions of experience, organization, education, projects, certificates, and awards.
- **Data Files**: JSON files in the repository that hold the content of the Website.
- **CDN Base URL**: The configured base URL for media files stored in Cloudflare R2.
- **API Base URL**: The configured base URL of the Cloudflare Worker.
- **Environment Configuration**: The `.env` file (with a committed `.env.example`) that holds CDN Base URL and API Base URL.
- **Contribution Worker**: The optional Cloudflare Worker that fetches and caches GitHub contribution data.
- **Contribution Graph**: The optional display of GitHub activity on the Website.
- **Progress Record**: The status notes kept in the spec documents describing which stages are finished.

## Requirements

### Requirement 1: Single Page Navigation

**User Story:** As a Visitor, I want a single page with a navbar that takes me to each section, so that I can find content quickly.

#### Acceptance Criteria

1. THE Website SHALL present the Sections in this order: Home, About, Skills, Portfolio, Contact.
2. THE Navbar SHALL contain the links Home, About, Skills, Portfolio, and Contact.
3. THE Navbar SHALL remain fixed at the top of the viewport at every scroll position.
4. WHEN a Visitor activates a Navbar link, THE Website SHALL scroll to the matching Section.
5. WHEN the Website scrolls to a Section through the Navbar, THE Website SHALL leave the Section title fully visible below the Navbar.
6. THE Website SHALL NOT display a back-to-top button.

### Requirement 2: Hiding Empty Content

**User Story:** As the Owner, I want empty content to stay hidden, so that the Website never shows blank or placeholder sections.

#### Acceptance Criteria

1. IF a Data File contains no items, THEN THE Website SHALL NOT render the group that depends on that Data File.
2. IF a Section has no visible groups, THEN THE Website SHALL NOT render that Section.
3. IF a Section is not rendered, THEN THE Navbar SHALL NOT show the link to that Section.
4. IF a Portfolio category has no items, THEN THE Website SHALL NOT render that category heading.

### Requirement 3: Home Section

**User Story:** As a Visitor, I want a clear introduction at the top, so that I know who the Owner is right away.

#### Acceptance Criteria

1. THE Home Section SHALL display, in order, a greeting, a role line, a short bio paragraph, and the CV Button.
2. THE Home Section SHALL display the Owner's photo as a WebP image with a transparent background.
3. WHILE the viewport is at desktop width, THE Home Section SHALL place the photo on the left and the text on the right.
4. WHILE the viewport is at mobile width, THE Home Section SHALL place the photo above the text and centered.
5. THE Home Section SHALL load the photo immediately and without lazy loading.
6. THE Home Section SHALL serve the photo from the Website's own files and not from the CDN Base URL.
7. THE Home Section SHALL render the greeting, role line, and bio as Descriptive Text.

### Requirement 4: CV Preview Page

**User Story:** As a Visitor, I want to preview and download the CV, so that I can read it quickly or keep a copy.

#### Acceptance Criteria

1. THE CV Button SHALL display the label "Preview/Download CV".
2. WHEN a Visitor activates the CV Button, THE Website SHALL open the CV Page in a new browser tab.
3. THE CV Page SHALL use the same theme as the rest of the Website.
4. THE CV Page SHALL display every CV page image in order, from the first page to the last.
5. THE CV Page SHALL display a Download button and a Back button at the top of the page.
6. WHEN a Visitor activates the Download button, THE CV Page SHALL download the CV PDF file served from the CDN Base URL.
7. WHEN a Visitor activates the Back button, THE CV Page SHALL navigate to the main Website page.
8. THE CV Page SHALL load the first CV page image immediately and load the remaining images lazily.
9. THE Website SHALL provide a single CV file for both languages.

### Requirement 5: About Section Layout

**User Story:** As a Visitor, I want to see experience, organization, and education side by side, so that I can understand the Owner's background at a glance.

#### Acceptance Criteria

1. THE About Section SHALL contain an Experience group, an Organization group, and an Education group.
2. WHILE the viewport is at desktop width, THE About Section SHALL place the Experience group at the top left, the Organization group below the Experience group, and the Education group on the right.
3. WHILE the viewport is at mobile width, THE About Section SHALL stack the groups in the order Experience, Organization, Education.
4. THE About Section SHALL render the Organization group title with the same heading style as the other group titles.
5. THE About Section SHALL render each entry description as Descriptive Text.

### Requirement 6: Skills Section

**User Story:** As a Visitor, I want to see the Owner's skills, so that I can judge the Owner's technical profile.

#### Acceptance Criteria

1. THE Skills Section SHALL display each skill as its logo followed by its name as a UI Term.
2. THE Skills Section SHALL NOT display skill levels.
3. THE Skills Section SHALL load skill logos as SVG files from the Website's own files and not from the CDN Base URL.
4. THE Skills Section SHALL NOT load any asset from a third-party CDN.

### Requirement 7: Portfolio Galleries

**User Story:** As a Visitor, I want to browse projects, certificates, and awards, so that I can see the Owner's work and achievements.

#### Acceptance Criteria

1. THE Portfolio Section SHALL present the Projects, Certificates, and Awards Galleries in that order.
2. THE Portfolio Section SHALL display each Gallery Item as an image together with a short description.
3. THE Portfolio Section SHALL NOT require a title, year, or category for a Gallery Item.
4. THE Portfolio Section SHALL display at most 5 Gallery Items per Gallery before the Visitor requests more.
5. IF a Gallery contains more than 5 Gallery Items, THEN THE Portfolio Section SHALL display a button labeled "Show more" below that Gallery.
6. WHEN a Visitor activates the "Show more" button of a Gallery, THE Portfolio Section SHALL display all remaining Gallery Items of that Gallery.
7. WHEN a Visitor activates the "Show more" button of a Gallery, THE Portfolio Section SHALL remove that button.
8. IF a Gallery contains 5 or fewer Gallery Items, THEN THE Portfolio Section SHALL NOT display a "Show more" button for that Gallery.
9. THE Portfolio Section SHALL display certificate images as provided, without automatic masking.
10. THE Portfolio Section SHALL render each Gallery Item description as Descriptive Text.

### Requirement 8: Image Loading

**User Story:** As a Visitor on a phone, I want images to load without slowing the page, so that the Website stays fast even with many images.

#### Acceptance Criteria

1. THE Website SHALL load every Gallery thumbnail with lazy loading.
2. THE Website SHALL define a width and a height for every Gallery Item so that the layout does not shift while images load.
3. WHERE a Gallery Item defines a thumbnail, THE Website SHALL show the thumbnail in the Gallery grid and load the full-size image only when a Visitor activates the thumbnail.
4. IF a Gallery Item does not define a thumbnail, THEN THE Website SHALL show the full-size image in the Gallery grid.
5. THE Website SHALL build every image URL for Gallery Items and CV pages from the CDN Base URL and a relative path stored in the Data Files.
6. THE Website SHALL NOT include any image conversion script or automatic image conversion feature.
7. THE Website SHALL provide alternative text for every image.

### Requirement 9: Language Support

**User Story:** As a Visitor, I want to read descriptions in Indonesian or English, so that I can use the language I prefer.

#### Acceptance Criteria

1. THE Website SHALL use Indonesian as the default language.
2. THE Language Toggle SHALL display the text "ID | EN" at the top right of the Website without flag icons.
3. WHEN a Visitor activates a language option in the Language Toggle, THE Website SHALL display all Descriptive Text in the chosen language.
4. THE Website SHALL display every UI Term in English in both languages.
5. IF a Localized Text has an empty value for the chosen language, THEN THE Website SHALL display the Localized Text value of the other language.
6. WHEN a Visitor chooses a language, THE Website SHALL remember the choice for the Visitor's next visit.
7. WHEN the Website first renders, THE Website SHALL display the remembered language without a visible switch from the default language.
8. THE Data Files SHALL store every Descriptive Text as a Localized Text.

### Requirement 10: Theme Support

**User Story:** As a Visitor, I want a dark default theme with an option to switch, so that I can read comfortably in any lighting.

#### Acceptance Criteria

1. THE Website SHALL use a dark minimalist theme (black and gray gradients) by default.
2. WHEN a Visitor activates the Theme Toggle, THE Website SHALL switch between the dark and light themes.
3. WHEN a Visitor chooses a theme, THE Website SHALL remember the choice for the Visitor's next visit.
4. WHEN the Website first renders, THE Website SHALL display the remembered theme without a visible switch from the default theme.
5. THE Website SHALL NOT use heavy animation.
6. WHERE the Visitor's device requests reduced motion, THE Website SHALL NOT use smooth scrolling.

### Requirement 11: Contact Section

**User Story:** As a Visitor, I want simple ways to contact the Owner, so that I can reach out without filling in a form.

#### Acceptance Criteria

1. THE Contact Section SHALL display a "Copy Email" button.
2. WHEN a Visitor activates the "Copy Email" button, THE Contact Section SHALL copy the Owner's Gmail address to the Visitor's clipboard.
3. WHEN the Gmail address is copied, THE Contact Section SHALL show a brief confirmation on the button.
4. IF copying to the clipboard fails, THEN THE Contact Section SHALL show the Gmail address as selectable text.
5. THE Contact Section SHALL display links to Instagram, LinkedIn, and GitHub.
6. THE Website SHALL NOT provide a contact form.
7. THE Website SHALL NOT depend on an email address under the custom domain.

### Requirement 12: Local Data Management

**User Story:** As the Owner, I want to manage content by editing files locally, so that adding, editing, and deleting data is easy without an admin dashboard.

#### Acceptance Criteria

1. THE Website SHALL read all content from the Data Files stored in the Git repository.
2. THE Website SHALL use one Data File per content group: profile, CV, experience, organization, education, skills, projects, certificates, and awards.
3. WHEN the Owner adds, edits, or deletes an entry in a Data File and rebuilds the Website, THE Website SHALL show the change.
4. THE Website SHALL NOT use a runtime database.
5. THE Website SHALL NOT include a custom admin dashboard.

### Requirement 13: Environment Configuration

**User Story:** As the Owner, I want base URLs kept in configuration, so that I can change domains without editing code.

#### Acceptance Criteria

1. THE Website SHALL read the CDN Base URL and the API Base URL from the Environment Configuration.
2. THE Website SHALL NOT contain a hardcoded CDN Base URL or API Base URL in source code.
3. THE Website SHALL provide a `.env.example` file in the repository listing each Environment Configuration variable.
4. THE Website SHALL NOT commit the real `.env` file to the repository.
5. WHEN the Owner changes a base URL in the Environment Configuration and rebuilds the Website, THE Website SHALL use the new base URL for all media and API requests.
6. THE Website SHALL NOT store secrets or tokens in the frontend code or in the Data Files.

### Requirement 14: Performance and Hosting

**User Story:** As a Visitor on any device, I want the Website to be fast and light, so that it opens quickly on a phone.

#### Acceptance Criteria

1. THE Website SHALL be built as static HTML, CSS, and JavaScript files.
2. THE Website SHALL use only small Vanilla JavaScript scripts for interactive behavior.
3. THE Website SHALL NOT ship a client-side UI framework bundle unless a component requires it.
4. THE Website SHALL NOT use a charting library.
5. THE Website SHALL be hosted on Cloudflare Pages.
6. THE Website SHALL serve large images and the CV files from Cloudflare R2 through the CDN Base URL.

### Requirement 15: Responsive and Accessible UI

**User Story:** As a Visitor, I want the Website to be comfortable on any screen size, so that I can use it on a phone, tablet, or desktop.

#### Acceptance Criteria

1. THE Website SHALL render without horizontal scrolling at viewport widths from small phone to desktop.
2. THE Navbar SHALL stay on a compact single row at mobile width without a hamburger menu, as long as all links fit.
3. THE Website SHALL size buttons and links for touch use, with a touch target of about 44 px.
4. THE Website SHALL provide sufficient text contrast in both themes.
5. THE Website SHALL show a visible keyboard focus indicator on every interactive element.
6. THE Website SHALL be checked at small phone, large phone, tablet, and desktop widths before a stage is marked finished.

### Requirement 16: Footer and Page Metadata

**User Story:** As the Owner, I want a simple footer and page metadata, so that the Website looks complete without extra features.

#### Acceptance Criteria

1. THE Website SHALL display a footer with a single line containing the copyright notice and the Owner's name.
2. THE Website SHALL define a page title and a page description as text in the page head.
3. THE Website SHALL NOT define a link preview image.

### Requirement 17: GitHub Contribution Graph

**User Story:** As a Visitor, I want to see the Owner's GitHub activity, so that I can judge the Owner's consistency.

#### Acceptance Criteria

1. WHERE the Contribution Graph is enabled, THE Website SHALL display the Owner's GitHub contribution activity.
2. WHERE the Contribution Graph is enabled, THE Website SHALL load the contribution data after the main page content has rendered.
3. WHERE the Contribution Graph is enabled, THE Contribution Worker SHALL cache GitHub contribution data and serve the cached data to the Website.
4. WHERE the Contribution Graph is enabled, THE Contribution Worker SHALL keep the GitHub token as a Worker secret that is never sent to the browser.
5. IF the Contribution Worker request fails, THEN THE Website SHALL hide the Contribution Graph and keep every other Section unchanged.

### Requirement 18: Progress Recording

**User Story:** As the Owner, I want progress recorded after each stage, so that a new chat can continue the project with the same context.

#### Acceptance Criteria

1. WHEN a stage is finished, THE Progress Record SHALL mark that stage as finished with a short explanatory note.
2. WHEN a stage is finished, THE Progress Record SHALL state which stage comes next.
3. WHEN a stage changes a decision or a design detail, THE Progress Record SHALL describe the change.
4. WHEN a stage is finished, THE Progress Record SHALL list the files or folders the stage created.
5. THE Progress Record SHALL be stored in the repository, so that it is available to a new chat.
