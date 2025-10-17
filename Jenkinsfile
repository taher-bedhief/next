@Library('shared') _

pipeline {
    agent any

    environment {
        DOCKER_IMAGE_NAME = "taher2bedhief/echry-app"
        DOCKER_MIGRATION_IMAGE_NAME = "taher2bedhief/echry-migration"
        DOCKER_IMAGE_TAG = "${env.BUILD_NUMBER}"
        GITHUB_CREDENTIALS = credentials('crd_github')
        GIT_BRANCH = "main"
        WORKSPACE_PATH = "${env.WORKSPACE}"
    }

    stages {
        stage('Test Shared Library') {
            steps {
                script {
                    shared() // Fonction de test dans vars/shared.groovy
                }
            }
        }

        stage('Cleanup Workspace') {
            steps {
                script {
                    clean_ws() // Fonction dans vars/clean_ws.groovy
                }
            }
        }

        stage('Clone Repository') {
            steps {
                script {
                    clone('https://github.com/taher-bedhief/ech-ry-site.git', env.GIT_BRANCH) // Fonction dans vars/clone.groovy
                }
            }
        }

        stage('Install Dependencies') {
            agent {
                docker {
                    image 'node:20-bullseye'
                    args "-u root:root -v ${env.WORKSPACE}:/workspace"
                }
            }
            steps {
                dir("${env.WORKSPACE}") {
                    sh 'npm ci'
                    sh 'npm install oidc-client-ts react-oidc-context --save'
                }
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
                                context: '.'
                            ) // Fonction dans vars/docker_build.groovy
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
                                context: '.'
                            )
                        }
                    }
                }
            }
        }

        stage('Run Unit Tests') {
            steps {
                script {
                    run_tests() // Fonction dans vars/run_tests.groovy
                }
            }
        }

        stage('Security Scan with Trivy') {
            steps {
                script {
                    trivy_scan() // Fonction dans vars/trivy_scan.groovy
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
                                credentials: 'crd_dockerhub'
                            ) // Fonction dans vars/docker_push.groovy
                        }
                    }
                }

                stage('Push Migration Image') {
                    steps {
                        script {
                            docker_push(
                                imageName: env.DOCKER_MIGRATION_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                credentials: 'crd_dockerhub'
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
                    ) // Fonction dans vars/update_k8s_manifests.groovy
                }
            }
        }
    }

    post {
        always {
            echo 'Pipeline completed.'
        }
        success {
            echo 'Pipeline succeeded!'
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
