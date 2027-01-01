MEYSAM FATHIZADEH — MULTI-PAGE GITHUB PAGES WEBSITE
==================================================

These files were built from your uploaded index(6).html. The site's visual
style and technical project content have been preserved. The website is
now split into individual pages linked together by the navigation bar.

NEW WEBSITE PAGES
-----------------
index.html                     Homepage (banner and introduction)
about.html                     About, Education, Technical Skills
experience.html                Research, Teaching, Industry
projects.html                  Three-project list
contact.html                   Academic/personal email, LinkedIn, Google Scholar
project-double-pendulum.html   Full double pendulum project
project-biped-walking.html     Full passive walker project
project-robotic-hand.html      Full robotic hand project

SHARED FILES
------------
assets/style.css               All original styles, plus active nav styling
assets/script.js               Mobile navigation menu and footer year
assets/images/biped-model-phases.png    Figure 2 from the prior embedded HTML
assets/images/biped-velocity-slope.png  Figure 11 from the prior embedded HTML

HOW TO PUBLISH TO YOUR EXISTING GITHUB PAGES REPOSITORY
------------------------------------------------------
1. Download and UNZIP this archive on your computer.
2. Open https://github.com/mftzeh/mftzeh.github.io
3. Upload all eight HTML files to the repository ROOT (the same
   location as your existing index.html).
   Place style.css and script.js inside assets/ (not the root).
4. Replace/overwrite index.html with the new index.html.
5. Upload both PNG files from this archive into assets/images/.
6. Keep your existing assets/images and assets/videos folders. Do not
   delete or rename any of their files.
7. Commit changes to main. Wait for GitHub Pages to deploy, then check
   https://mftzeh.github.io/ and each navigation and project link.

NOTE: GitHub's Upload files interface may not overwrite an existing file
in every workflow. You can open an existing filename (index.html), click
Edit, replace its contents and commit. For many files, cloning the repo
and using git add/commit/push from VS Code is easier.

IMPORTANT MEDIA FILES — ALREADY IN YOUR REPOSITORY OR LOCAL FOLDER
------------------------------------------------------------------
assets/images/banner.png
assets/images/MontecarloHarvest.png
assets/images/MontecarloHarvestalpha735.png
assets/images/setup.png
assets/images/pulley.png
assets/videos/double-pendulum.mp4
assets/videos/biped-walking.mp4
assets/videos/robotic_hand.mp4   (underscore in the actual HTML source)

These existing files are NOT included in the ZIP, because you did not
attach them with the source HTML. They must remain at these exact paths
in your GitHub repository for every image/video to work.

HOW TO EDIT LATER
-----------------
Navigation changes: update the common header links in each HTML page.
Colors / shared layouts: edit assets/style.css once (affects all pages).
Mobile menu / automatic copyright year: edit assets/script.js once.
Individual project text: edit only project-double-pendulum.html,
  project-biped-walking.html, or project-robotic-hand.html.
About content: edit about.html. Experience: experience.html.
Contact information: contact.html. Homepage: index.html.

GitHub Pages does not automatically extract uploaded ZIP archives:
UPLOAD the unzipped files and folder contents, not the ZIP itself.
