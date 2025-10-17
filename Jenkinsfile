{
  "library": "shared",
  "pipeline": {
    "agent": "any",
    "environment": {
      "DOCKER_IMAGE_NAME": "taher2bedhief/echry-app",
      "DOCKER_MIGRATION_IMAGE_NAME": "taher2bedhief/echry-migration",
      "DOCKER_IMAGE_TAG": "${env.BUILD_NUMBER}",
      "GITHUB_CREDENTIALS": "credentials('crd_github')",
      "GIT_BRANCH": "main"
    },
    "stages": [
      {
        "name": "Test Shared Library",
        "steps": [
          { "script": "shared()" }
        ]
      },
      {
        "name": "Cleanup Workspace",
        "steps": [
          { "script": "clean_ws()" }
        ]
      },
      {
        "name": "Clone Repository",
        "steps": [
          { "script": "clone('https://github.com/taher-bedhief/ech-ry-site.git', env.GIT_BRANCH)" }
        ]
      },
      {
        "name": "Build Docker Images",
        "stages": [
          {
            "name": "Build Main App Image",
            "steps": [
              {
                "script": "docker_build(imageName: env.DOCKER_IMAGE_NAME, imageTag: env.DOCKER_IMAGE_TAG, dockerfile: 'ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID', context: '.')"
              }
            ]
          },
          {
            "name": "Build Migration Image",
            "steps": [
              {
                "script": "docker_build(imageName: env.DOCKER_MIGRATION_IMAGE_NAME, imageTag: env.DOCKER_IMAGE_TAG, dockerfile: 'scripts/ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID.migration', context: '.')"
              }
            ]
          }
        ]
      },
      {
        "name": "Run Unit Tests",
        "steps": [
          { "script": "run_tests()" }
        ]
      },
      {
        "name": "Security Scan with Trivy",
        "steps": [
          { "script": "trivy_scan()" }
        ]
      },
      {
        "name": "Push Docker Images",
        "stages": [
          {
            "name": "Push Main App Image",
            "steps": [
              {
                "script": "docker_push(imageName: env.DOCKER_IMAGE_NAME, imageTag: env.DOCKER_IMAGE_TAG, credentials: 'crd_dockerhub')"
              }
            ]
          },
          {
            "name": "Push Migration Image",
            "steps": [
              {
                "script": "docker_push(imageName: env.DOCKER_MIGRATION_IMAGE_NAME, imageTag: env.DOCKER_IMAGE_TAG, credentials: 'crd_dockerhub')"
              }
            ]
          }
        ]
      },
      {
        "name": "Update Kubernetes Manifests",
        "steps": [
          {
            "script": "update_k8s_manifests(imageTag: env.DOCKER_IMAGE_TAG, manifestsPath: 'kubernetes', gitCredentials: 'crd_github', gitUserName: 'Jenkins CI', gitUserEmail: 'tbedhief20@gmail.com')"
          }
        ]
      }
    ],
    "post": {
      "always": [{ "echo": "Pipeline terminée." }],
      "success": [{ "echo": "Pipeline réussie !" }],
      "failure": [{ "echo": "Pipeline échouée !" }]
    }
  }
}
