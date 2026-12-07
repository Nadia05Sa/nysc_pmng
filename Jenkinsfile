pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = 'pmng'
        COMPOSE_FILE = 'docker-compose.yml'
    }

    stages {
        stage('Preparar') {
            steps {
                script {
                    def rawBranch = env.BRANCH_NAME ?: env.GIT_BRANCH ?: env.gitlabBranch ?: 'develop'
                    def branch = rawBranch.replaceAll('^origin/', '').replaceAll('^refs/heads/', '')
                    env.DEPLOY_BRANCH = branch
                    env.IMAGE_TAG = (branch == 'prod') ? 'prod' : ((branch == 'test') ? 'test' : 'dev')

                    if (branch == 'prod') {
                        env.ENV_CREDENTIAL_ID = 'pmng-env-prod'
                    } else if (branch == 'test') {
                        env.ENV_CREDENTIAL_ID = 'pmng-env-test'
                    } else {
                        env.ENV_CREDENTIAL_ID = 'pmng-env'
                    }

                    echo "Rama detectada: ${env.DEPLOY_BRANCH}"
                    echo "IMAGE_TAG: ${env.IMAGE_TAG}"
                    echo "Credential: ${env.ENV_CREDENTIAL_ID}"
                }
            }
        }

        stage('Verificar Docker') {
            steps {
                sh '''
                    if ! docker info >/dev/null 2>&1; then
                      echo "ERROR: Docker no está corriendo. Abre Docker Desktop y vuelve a lanzar el job."
                      exit 1
                    fi
                    docker network inspect pmng-net >/dev/null 2>&1 || docker network create pmng-net
                '''
            }
        }

        stage('Detener servicios') {
            steps {
                withCredentials([file(credentialsId: "${env.ENV_CREDENTIAL_ID}", variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=${IMAGE_TAG}
                        docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file "$ENV_FILE" down || true
                    '''
                }
            }
        }

        stage('Eliminar imagenes') {
            steps {
                withCredentials([file(credentialsId: "${env.ENV_CREDENTIAL_ID}", variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=${IMAGE_TAG}
                        IMAGES=$(docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file "$ENV_FILE" config --images | sort -u)
                        for IMAGE in $IMAGES; do
                            echo "Eliminando imagen: $IMAGE"
                            docker rmi "$IMAGE" || true
                        done
                    '''
                }
            }
        }

        stage('Construir proyecto') {
            steps {
                withCredentials([file(credentialsId: "${env.ENV_CREDENTIAL_ID}", variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=${IMAGE_TAG}
                        docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file "$ENV_FILE" build --no-cache
                    '''
                }
            }
        }

        stage('Levantar servicios') {
            steps {
                withCredentials([file(credentialsId: "${env.ENV_CREDENTIAL_ID}", variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=${IMAGE_TAG}
                        docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file "$ENV_FILE" up -d
                        docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file "$ENV_FILE" ps
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline finalizado correctamente.'
        }
        failure {
            echo 'Error durante la ejecución del pipeline.'
        }
    }
}
