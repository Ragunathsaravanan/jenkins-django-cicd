
# RPS Fighter — React + Vite + Jenkins CI/CD

React conversion of the Rock-Paper-Scissors Fighter game. Gameplay keeps the three moves, random computer move, match/win/loss/tie statistics, five-hit battle, restart, and animated fighters. It can use the original repository's image assets.

## 1. Add original game assets

Clone your original repository in a separate folder:

```powershell
git clone https://github.com/Ragunathsaravanan/rps-fighter.git original-rps-fighter
```

Copy its `resources` folder into this project's `public` folder. The final location should be `public/resources/`. This preserves your original character and move images.

## 2. Run locally

```powershell
npm install
npm test
npm run build
npm run dev
```

Open the Vite URL printed in the terminal, normally http://localhost:5173.

## 3. Push this converted project to GitHub

Create a new repository, for example `rps-fighter-react-cicd`, then:

```powershell
git init
git add .
git commit -m "Convert RPS Fighter to React and add Jenkins pipeline"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rps-fighter-react-cicd.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## 4. Jenkins setup

1. Install Jenkins Pipeline and NodeJS plugins.
2. Go to Manage Jenkins → Tools and configure NodeJS with the name `NodeJS`.
3. Create a Pipeline job → Pipeline script from SCM → Git.
4. Enter the new repository URL, branch `*/main`, Script Path `Jenkinsfile`.
5. Configure GitHub webhook if GitHub can reach your Jenkins server. For local-only practice, use Poll SCM.
6. Make sure the Windows account running Jenkins can write to `C:\JenkinsDeploy\rps-fighter`.

Pipeline: Git checkout → npm install → npm test → npm run build → copy `dist` into `C:\JenkinsDeploy\rps-fighter`.

To serve the deployed static site, install a static server once with `npm install -g serve`, then run `serve C:\JenkinsDeploy\rps-fighter`.
# jenkins-django-cicd
>>>>>>> 4afc45f38f7c6b78aac1cfcab785d4987083cad2
