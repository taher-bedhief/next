pipeline {
  agent any

  environment {
    APP_NAME = "ech-ry-site"
    DOCKER_IMAGE = "echry/${APP_NAME}:latest"
  }

  stages {

    stage('Checkout Code') {
      steps {
        echo "📦 Checking out source code..."
        checkout scm
      }
    }

    stage('Install Dependencies & Build') {
      agent {
        docker {
          image 'node:20'  // ✅ Uses Node.js 20 for npm builds
          args '-v /var/run/docker.sock:/var/run/docker.sock'
        }
      }
      steps {
        echo "⚙️ Installing dependencies and building the project..."
        dir('ech-ry-site') {
          sh '''
            npm install
            npm run build
          '''
        }
      }
    }

    stage('Build Docker Image') {
      steps {
        echo "🐳 Building Docker image..."
        dir('ech-ry-site') {
          sh '''
            docker build -t $DOCKER_IMAGE .
          '''
        }
      }
    }

    stage('Push Docker Image') {
      when {
        expression { env.BRANCH_NAME == 'main' || env.BRANCH_NAME == 'master' }
      }
      steps {
        echo "🚀 Pushing Docker image to the registry..."
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh '''
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push $DOCKER_IMAGE
          '''
        }
      }
    }

    stage('Deploy to EKS') {
      steps {
        echo "☸️ Deploying application to EKS..."
        sh '''
          kubectl rollout restart deployment/echry-deployment -n easyshop || true
          kubectl get pods -n easyshop
        '''
      }
    }
  }

  post {
    always {
      echo "🏁 Pipeline finished — success or failure."
    }
    failure {
      echo "❌ Pipeline failed."
    }
    success {
      echo "✅ Deployment completed successfully!"
    }
  }
}
