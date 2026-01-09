@Library('shared') _

pipeline {
    agent any

    environment {
        DOCKER_IMAGE_NAME           = "taher2bedhief/echry-app"
        DOCKER_MIGRATION_IMAGE_NAME = "taher2bedhief/echry-migration"
        DOCKER_IMAGE_TAG            = "${BUILD_NUMBER}"

        GIT_BRANCH            = "main"
        DOCKERHUB_CREDENTIALS = 'crd_dockerhub'

        MONGO_URI = credentials('atlas_mongodb_uri')
    }

    stages {

        stage('Test Shared Library') {
            steps {
                script { shared() }
            }
        }

        stage('Cleanup Workspace') {
            steps {
                script { clean_ws() }
            }
        }

        stage('Clone Repository') {
            steps {
                script {
                    clone(
                        'https://github.com/taher-bedhief/ech-ry-site.git',
                        env.GIT_BRANCH
                    )
                }
            }
        }

        stage('Install Dependencies') {
            agent {
                docker {
                    image 'node:20-bullseye'
                    args "-u root:root -e MONGO_URI=${env.MONGO_URI} -v ${env.WORKSPACE}:${env.WORKSPACE} -w ${env.WORKSPACE}"
                }
            }
            steps {
                sh 'npm ci --legacy-peer-deps'
                sh 'npx next telemetry disable'
            }
        }

        stage('Build Docker Images') {
            parallel {
                stage('Build Main App Image') {
                    steps {
                        script {
                            docker_build(
                                imageName: env.DOCKER_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                dockerfile: 'ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID',
                                context: '.',
                                buildArgs: ["MONGO_URI=${env.MONGO_URI}"]
                            )
                        }
                    }
                }

                stage('Build Migration Image') {
                    steps {
                        script {
                            docker_build(
                                imageName: env.DOCKER_MIGRATION_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                dockerfile: 'scripts/ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID.migration',
                                context: '.',
                                buildArgs: ["MONGO_URI=${env.MONGO_URI}"]
                            )
                        }
                    }
                }
            }
        }

        stage('Run Unit Tests') {
            agent {
                docker {
                    image 'node:20-bullseye'
                    args "-u root:root -v ${env.WORKSPACE}:${env.WORKSPACE} -w ${env.WORKSPACE}"
                }
            }
            steps {
                script {
                    run_tests()
                }
            }
        }

        stage('Security Scan with Trivy') {
            steps {
                script {
                    // Cache persistant Trivy (DB téléchargée une seule fois)
                    sh 'mkdir -p /var/lib/jenkins/trivy-cache'

                    sh """
                      docker run --rm \
                        -v /var/run/docker.sock:/var/run/docker.sock \
                        -v \$PWD:/workspace \
                        -v /var/lib/jenkins/trivy-cache:/root/.cache/ \
                        aquasec/trivy:latest fs \
                        --cache-dir /root/.cache/ \
                        --scanners vuln \
                        --severity HIGH,CRITICAL \
                        --no-progress \
                        /workspace || true
                    """
                }
            }
        }

        stage('Push Docker Images') {
            parallel {
                stage('Push Main App Image') {
                    steps {
                        script {
                            docker_push(
                                imageName: env.DOCKER_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                credentials: env.DOCKERHUB_CREDENTIALS
                            )
                        }
                    }
                }

                stage('Push Migration Image') {
                    steps {
                        script {
                            docker_push(
                                imageName: env.DOCKER_MIGRATION_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                credentials: env.DOCKERHUB_CREDENTIALS
                            )
                        }
                    }
                }
            }
        }

        stage('Update Kubernetes Manifests') {
            steps {
                script {
                    update_k8s_manifests(
                        imageTag: env.DOCKER_IMAGE_TAG,
                        manifestsPath: 'kubernetes',
                        gitCredentials: 'crd_github',
                        gitUserName: 'Jenkins CI',
                        gitUserEmail: 'tbedhief20@gmail.com'
                    )
                }
            }
        }
    }

    post {
        always {
            echo '📌 Pipeline finished.'
            cleanWs()
        }
        success {
            echo '✅ Pipeline succeeded!'
        }
        failure {
            echo '❌ Pipeline failed.'
        }
    }
}
