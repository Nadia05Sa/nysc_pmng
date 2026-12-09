// Multibranch: develop -> test -> prod.
// develop/test construyen imágenes (validación) y promueven; prod despliega en /pmng.
// Con 1.9 GB de RAM solo corre una instancia (Java + MySQL), la de prod.
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        COMPOSE_FILE = 'docker-compose.yml'
        PROMOTE_TO = "${env.BRANCH_NAME == 'develop' ? 'test' : (env.BRANCH_NAME == 'test' ? 'prod' : '')}"
    }

    stages {
        stage('Verificar Docker') {
            steps {
                sh '''
                    docker info >/dev/null
                    docker network inspect pmng-net >/dev/null 2>&1 || docker network create pmng-net
                '''
            }
        }

        stage('Build') {
            when {
                not { branch 'prod' }
            }
            steps {
                withCredentials([file(credentialsId: 'pmng-env-prod', variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=ci-${BRANCH_NAME}
                        docker compose -p pmng-ci -f ${COMPOSE_FILE} --env-file "$ENV_FILE" build pmng-backend pmng-frontend
                    '''
                }
            }
        }

        stage('Desplegar prod') {
            when { branch 'prod' }
            steps {
                withCredentials([file(credentialsId: 'pmng-env-prod', variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=prod
                        docker compose -p pmng -f ${COMPOSE_FILE} --env-file "$ENV_FILE" up -d --build pmng-backend pmng-frontend
                        docker compose -p pmng -f ${COMPOSE_FILE} --env-file "$ENV_FILE" ps
                        # nginx cachea la IP del contenedor; tras recrearlo hay que recargar.
                        docker exec nginx nginx -s reload
                    '''
                }
            }
        }

        stage('Salud') {
            when { branch 'prod' }
            steps {
                sh '''
                    for i in $(seq 1 36); do
                      front=$(curl -sk -o /dev/null -w "%{http_code}" https://nadyta.duckdns.org/pmng/)
                      api=$(curl -sk -o /dev/null -w "%{http_code}" https://nadyta.duckdns.org/pmng-api/)
                      echo "intento $i front=$front api=$api"
                      if [ "$front" = "200" ] && [ "$api" -ge 200 ] && [ "$api" -lt 500 ]; then
                        echo "pmng sano"; exit 0
                      fi
                      sleep 5
                    done
                    echo "pmng no respondió"; exit 1
                '''
            }
        }

        stage('Promover') {
            when {
                anyOf { branch 'develop'; branch 'test' }
            }
            steps {
                withCredentials([usernamePassword(credentialsId: 'usuario-git', usernameVariable: 'GIT_USER', passwordVariable: 'GIT_TOKEN')]) {
                    sh '''
                        REPO=$(git config --get remote.origin.url | sed -E 's#^https://([^@]+@)?##')
                        AUTH_URL="https://${GIT_USER}:${GIT_TOKEN}@${REPO}"
                        git config user.name "Jenkins CI"
                        git config user.email "jenkins@nadyta.duckdns.org"
                        git fetch -q "$AUTH_URL" "+refs/heads/${PROMOTE_TO}:refs/remotes/promo/${PROMOTE_TO}"
                        git checkout -q -B "promo-${PROMOTE_TO}" "refs/remotes/promo/${PROMOTE_TO}"
                        git merge --no-edit -m "Promote ${BRANCH_NAME} to ${PROMOTE_TO} (build ${BUILD_NUMBER})" "$GIT_COMMIT"
                        git push -q "$AUTH_URL" "HEAD:${PROMOTE_TO}"
                        echo "Promovido ${BRANCH_NAME} -> ${PROMOTE_TO}"
                    '''
                }
            }
        }
    }

    post {
        always {
            sh 'docker image prune -f >/dev/null 2>&1 || true'
        }
    }
}
