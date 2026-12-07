pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = 'pmng'
        COMPOSE_FILE = 'docker-compose.yml'
        ENV_FILE = credentials('pmng-env')
        IMAGE_TAG = "${env.BRANCH_NAME == 'prod' ? 'prod' : (env.BRANCH_NAME == 'test' ? 'test' : 'dev')}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Detener servicios') {
            steps {
                echo "Deteniendo contenedores (${IMAGE_TAG})..."
                sh '''
                    export IMAGE_TAG=${IMAGE_TAG}
                    docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file ${ENV_FILE} down || true
                '''
            }
        }

        stage('Eliminar imagenes') {
            steps {
                echo 'Eliminando imagenes anteriores...'
                sh '''
                    export IMAGE_TAG=${IMAGE_TAG}
                    IMAGES=$(docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file ${ENV_FILE} config --images | sort -u)
                    for IMAGE in $IMAGES; do
                        echo "Eliminando imagen: $IMAGE"
                        docker rmi "$IMAGE" || true
                    done
                '''
            }
        }

        stage('Construir proyecto') {
            steps {
                echo 'Construyendo nuevas imagenes...'
                sh '''
                    export IMAGE_TAG=${IMAGE_TAG}
                    docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file ${ENV_FILE} build --no-cache
                '''
            }
        }

        stage('Levantar servicios') {
            steps {
                echo 'Levantando servicios...'
                sh '''
                    export IMAGE_TAG=${IMAGE_TAG}
                    docker compose -p ${COMPOSE_PROJECT_NAME} -f ${COMPOSE_FILE} --env-file ${ENV_FILE} up -d
                '''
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
