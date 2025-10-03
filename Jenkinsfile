@Library('shared') _

pipeline {
    agent any

    environment {
        DOCKER_IMAGE_NAME = 'taher2bedhief/echry-app'
        DOCKER_MIGRATION_IMAGE_NAME = 'taher2bedhief/echry-migration'
        DOCKER_IMAGE_TAG = "${BUILD_NUMBER}"
        GITHUB_CREDENTIALS = credentials('crd_github')
        GIT_BRANCH = "main"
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
                script { clone("https://github.com/taher-bedhief/ech-ry-site.git", env.GIT_BRANCH) }
            }
        }

        stage('Build Docker Images') {
            parallel {
                stage('Build Main App Image') {
                    steps {
                        script {
                            sh """
                                docker_build(
                                    imageName: '${env.DOCKER_IMAGE_NAME}',
                                    imageTag: '${env.DOCKER_IMAGE_TAG}',
                                    dockerfile: 'ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID',
                                    context: '.'
                                ) | fold -s -w 120
                            """
                        }
                    }
                }

                stage('Build Migration Image') {
                    steps {
                        script {
                            sh """
                                docker_build(
                                    imageName: '${env.DOCKER_MIGRATION_IMAGE_NAME}',
                                    imageTag: '${env.DOCKER_IMAGE_TAG}',
                                    dockerfile: 'scripts/ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID.migration',
                                    context: '.'
                                ) | fold -s -w 120
                            """
                        }
                    }
                }
            }
        }

        stage('Run Unit Tests') {
            steps {
                script {
                    sh 'run_tests() | fold -s -w 120'
                }
            }
        }

        stage('Security Scan with Trivy') {
            steps {
                script {
                    sh 'trivy_scan() | fold -s -w 120'
                }
            }
        }

        stage('Push Docker Images') {
            parallel {
                stage('Push Main App Image') {
                    steps {
                        script {
                            sh """
                                docker_push(
                                    imageName: '${env.DOCKER_IMAGE_NAME}',
                                    imageTag: '${env.DOCKER_IMAGE_TAG}',
                                    credentials: 'crd_dockerhub'
                                ) | fold -s -w 120
                            """
                        }
                    }
                }

                stage('Push Migration Image') {
                    steps {
                        script {
                            sh """
                                docker_push(
                                    imageName: '${env.DOCKER_MIGRATION_IMAGE_NAME}',
                                    imageTag: '${env.DOCKER_IMAGE_TAG}',
                                    credentials: 'crd_dockerhub'
                                ) | fold -s -w 120
                            """
                        }
                    }
                }
            }
        }

        stage('Update Kubernetes Manifests') {
            steps {
                script {
                    sh """
                        update_k8s_manifests(
                            imageTag: '${env.DOCKER_IMAGE_TAG}',
                            manifestsPath: 'kubernetes',
                            gitCredentials: 'crd_github',
                            gitUserName: 'Jenkins CI',
                            gitUserEmail: 'tbedhief20@gmail.com'
                        ) | fold -s -w 120
                    """
                }
            }
        }
    }

    post {
        always { echo "Pipeline terminée." }
        success { echo "Pipeline réussie !" }
        failure { echo "Pipeline échouée !" }
    }
}
