
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        DEPLOY_DIR = 'C:\\JenkinsDeploy\\rps-fighter'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npm test'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Deploy to Local Folder') {
            steps {
                powershell '''
                    $destination = $env:DEPLOY_DIR

                    New-Item -ItemType Directory -Force -Path $destination | Out-Null

                    Get-ChildItem -Path $destination -Force -ErrorAction SilentlyContinue |
                        Remove-Item -Recurse -Force

                    Copy-Item -Path "dist\\*" -Destination $destination -Recurse -Force

                    Write-Host "RPS Fighter deployed to $destination"
                '''
            }
        }
    }

    post {
        success {
            echo 'Tests passed, production build created and deployed.'
        }

        failure {
            echo 'Pipeline failed. Check the Jenkins stage logs.'
        }
    }
}
