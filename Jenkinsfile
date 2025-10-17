@Library('shared') _

pipeline {
    agent any

    tools {
        nodejs 'Node 18' // Make sure this matches the name in Jenkins Global Tool Configuration
    }

    environment {
        DOCKER_IMAGE_NAME = 'taher2bedhief/echry-app'
        DOCKER_MIGRATION_IMAGE_NAME = 'taher2bedhief/echry-migration'
        DOCKER_IMAGE_TAG = "${env.BUILD_NUMBER}"
        GITHUB_CREDENTIALS = credentials('crd_github')
        GIT_BRANCH = "main"
    }

    stages {
        stage('Test Shared Library') {
            steps {
                script { shared() }
            }
        }

        stage('Clean Workspace') {
            steps {
                script { clean_ws() }
            }
        }

        stage('Clone Repository') {
            steps {
                script { clone("https://github.com/taher-bedhief/ech-ry-site.git", env.GIT_BRANCH) }
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('ech-ry-site') {
                    sh '''
                        npm install
                        npm install oidc-client-ts react-oidc-context --save
                        echo "OIDC dependencies installed successfully"
                    '''
                }
            }
        }

        stage('Configure OIDC') {
            steps {
                dir('ech-ry-site') {
                    sh '''
                        echo "OIDC configuration ready"
                        # You can copy oidc-config.ts or .env setup here if needed
                        # Example: cp scripts/oidc-config.ts src/oidc-config.ts
                    '''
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
                                context: '.'
                            )
                        }
                    }
                }
            }
        }

        stage('Run Unit Tests') {
            steps {
                script { run_tests() }
            }
        }

        stage('Security Scan with Trivy') {
            steps {
                script { trivy_scan() }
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
                    )
                }
            }
        }
    }

    post {
        always { echo "Pipeline completed." }
        success { echo "Pipeline succeeded!" }
        failure { echo "Pipeline failed!" }
    }
}
