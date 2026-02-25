pipeline {
    agent any

    environment {
        NODE_HOME = "/usr/local"
        PATH = "${NODE_HOME}/bin:${PATH}"

        // GitHub Credentials
        GIT_CRED = "github-token-wildace"

        // DockerHub Credentials
        DOCKER_CRED = "dockerhub-access-token"

        // Docker Image Info
        DOCKER_IMAGE = "wildace/baccarat-electronic-table"
        DOCKER_TAG = "v${env.BUILD_NUMBER}"
    }

    stages {

        stage('Checkout Repo') {
            steps {
                echo "🔹 Checking out baccarat-mono-repo..."

                deleteDir()

                withCredentials([usernamePassword(credentialsId: "${GIT_CRED}",
                    usernameVariable: 'GIT_USER', passwordVariable: 'GIT_PASS')]) {

                    sh '''
                        git clone https://${GIT_USER}:${GIT_PASS}@github.com/1-Wildace/baccarat-mono-repo.git .
                    '''
                }
            }
        }

        stage('Build Topper React App') {
            steps {
                echo "⚛️ Building topper-react-app..."

                dir('topper-react-app') {
                    sh '''
                        node -v
                        npm -v

                        echo "📦 Installing dependencies for Topper..."
                        npm install --legacy-peer-deps

                        echo "🏗️ Building Topper..."
                        npm run build || npm run build:prod
                    '''
                }
            }
        }

        stage('Build Admin React App') {
            steps {
                echo "🛠️ Building admin-react-app..."

                dir('admin-react-app') {
                    sh '''
                        node -v
                        npm -v

                        echo "📦 Installing dependencies for Admin..."
                        npm install --legacy-peer-deps

                        echo "🏗️ Building Admin..."
                        npm run build || npm run build:prod
                    '''
                }
            }
        }

        stage('Copy Build Outputs') {
            steps {
                echo "📁 Copying all React builds to server/public/"

                sh '''
                    mkdir -p server/public/topper
                    mkdir -p server/public/admin

                    cp -r topper-react-app/release/* server/public/topper/
                    cp -r admin-react-app/release/* server/public/admin/
                '''
            }
        }

        stage('Docker Build & Push') {
            steps {
                echo "🐳 Building & pushing Docker → ${DOCKER_IMAGE}:${DOCKER_TAG}"

                withCredentials([usernamePassword(credentialsId: "${DOCKER_CRED}",
                    usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {

                    sh '''
                        echo "🔐 Logging into DockerHub..."
                        echo "${DOCKER_PASS}" | docker login -u "${DOCKER_USER}" --password-stdin

                        echo "📦 Building Docker image (Dockerfile in electronic-table/)..."
                        docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} electronic-table/

                        echo "🏷️ Tagging latest..."
                        docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_IMAGE}:latest

                        echo "⬆️ Pushing image..."
                        docker push ${DOCKER_IMAGE}:${DOCKER_TAG}
                        docker push ${DOCKER_IMAGE}:latest
                    '''
                }
            }
        }
    }

    post {
        success {
            echo "🎉 SUCCESS — Image pushed → ${DOCKER_IMAGE}:${DOCKER_TAG}"
        }
        failure {
            echo "❌ FAILED — Check logs!"
        }
    }
}
