PUT YOUR IMAGES IN THIS FOLDER
==============================

1. Copy your picture files here (jpg, png or webp work best).
   Tip: keep each one under ~500 KB and about 1600 px wide so the site loads fast.
   Avoid spaces in file names, e.g. use  office-team.jpg  not  Office Team.JPG

2. Open  content/site.ts  and point to the file with a path that starts with /images/
   Example:
     images: [
       { src: "/images/office-team.jpg", caption: "Our team in 2024" },
     ]

3. Save. Images without a  src  show a dashed placeholder box instead.

Your resume: put resume.pdf in the  public  folder (one level up) and the
"Download résumé" button will work.
