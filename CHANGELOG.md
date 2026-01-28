# UI Changes
1. [DONE] The terminal textbox has a white bar which doesnt make sense. (Fixed: Updated CSS to force green caret color with !important)
2. [DONE] Padding on the cards for projects, work experiences, is too close to the top and left. I think the cards could be designed better.
3. [DONE] Need to double enter for the command to register, pressing enter should register it (Fixed: added missing onMounted import)
4. [DONE] The "Currently At" for the personal page side has no spacing/padding so it shows "Currently atCPF Board" (Fixed: added space between spans)
5. [DONE] Some of the boxes arent aligned, like on /contact (get in touch box), /home (box of commands), about me box in /about. (Added overflow-x and responsive font sizing)


# Functional Changes
1. [DONE] Clicking on a project or work experience should open a modal (with a similar theme) with more details/information. The modal should be quite big as I might include screenshots or even links to the proejct itself. The content can be placeholder for now as I will add them later. (Fixed: UiTechIcon -> TechIcon, UiDetailModal -> DetailModal component naming, modal enlarged to max-w-4xl)
2. [DONE] Change the email to: ejkoh2001@gmail.com (Updated in profile.ts and ascii.ts)
3. [DONE] Though i know it is terminal, for ease of use (if HR is checking the website out) allow them to click on the commands on the home page (help box) (this would autofill the command and also enter it for them) (Replaced ASCII with interactive clickable buttons)


# Technical Fixes
1. [DONE] Updated Vue from 3.4.31 to ^3.5.13 to fix useTemplateRef error from @nuxt/icon
2. [DONE] Updated vue-router to ^4.5.0 for compatibility
