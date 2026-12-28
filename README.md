# Semira Gebremikael · Developer portfolio

[Visit my portfolio](https://semiragebremikael.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/semira-gebremikael150/) · [GitHub](https://github.com/SemiraGebremikael)

I’m a .NET developer. This portfolio brings together my experience, education and four interactive web projects built with HTML, CSS and JavaScript.

## Try the projects

| Project | What to try | Source |
| --- | --- | --- |
| [EduEmpire](https://semiragebremikael.github.io/EduEmpire/) | Take a web development quiz, write a lesson note and return to your progress dashboard. | [Code](https://github.com/SemiraGebremikael/EduEmpire) |
| [CodeCraft Consulting](https://semiragebremikael.github.io/CodeCraft-Consulting/) | Change the brand and palette in a live website preview, then download a project brief. | [Code](https://github.com/SemiraGebremikael/CodeCraft-Consulting) |
| [ShoeShineSolutions](https://semiragebremikael.github.io/ShoeShineSolutions-website/) | Choose a material and a cleaning problem to get a step-by-step shoe care plan. | [Code](https://github.com/SemiraGebremikael/ShoeShineSolutions-website) |
| [Matportalen](https://semiragebremikael.github.io/Matportalen/) | Search recipes in Swedish, save favorites and change the serving count to update your shopping list. | [Code](https://github.com/SemiraGebremikael/Matportalen) |

The demos use browser local storage. Notes, progress and preferences stay in the current browser profile. Clearing site data removes them.

## Run locally

With Git and Python 3 installed, run the following commands in a terminal.

```sh
git clone https://github.com/SemiraGebremikael/portfolio.git
cd portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:8000/) and select **Live demo** on a project card. Press Ctrl+C in the terminal to stop the server. No build step or package installation is required.

## How the site is organized

- [index.html](index.html) contains the profile, skills, projects, experience and contact sections.
- [css](css/) and [js](js/) contain the portfolio styles and scripts, including Bootstrap and Animate On Scroll.
- [assets/img](assets/img/) contains the profile photo, CV and project screenshots.
- [projects](projects/) contains the demos served from the portfolio. Each demo also has a standalone repository linked above.

When updating a demo, apply the change to both copies and check that each **Portfolio** link points back to the project gallery.
