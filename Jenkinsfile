@Library('shared') _

pipeline {
    agent any

    environment {
        DOCKER_IMAGE_NAME = "taher2bedhief/echry-app"
        DOCKER_MIGRATION_IMAGE_NAME = "taher2bedhief/echry-migration"
        DOCKER_IMAGE_TAG = "${env.BUILD_NUMBER}"
        GITHUB_CREDENTIALS = credentials('crd_github')
        GIT_BRANCH = "main"
        WORKSPACE_PATH = "/workspace"
    }

    stages {
        stage('Test Shared Library') {
            agent any
            steps {
                script {
                    shared()
                }
            }
        }

        stage('Cleanup Workspace') {
            agent any
            steps {
                script {
                    clean_ws()
                }
            }
        }

        stage('Clone Repository') {
            agent any
            steps {
                script {
                    clone('https://github.com/taher-bedhief/ech-ry-site.git', env.GIT_BRANCH)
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
                    agent any
                    steps {
                        script {
                            docker_build(
                                imageName: env.DOCKER_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                dockerfile: 'ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID',
                                context: '.'
                            )
                        }
                    }
                }

                stage('Build Migration Image') {
                    agent any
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
            agent any
            steps {
                script {
                    run_tests()
                }
            }
        }

        stage('Security Scan with Trivy') {
            agent any
            steps {
                script {
                    trivy_scan()
                }
            }
        }

        stage('Push Docker Images') {
            parallel {
                stage('Push Main App Image') {
                    agent any
                    steps {
                        script {
                            docker_push(
                                imageName: env.DOCKER_IMAGE_NAME,
                                imageTag: env.DOCKER_IMAGE_TAG,
                                credentials: 'crd_dockerhub'
                            )
                        }
                    }
                }

                stage('Push Migration Image') {
                    agent any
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
            agent any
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
