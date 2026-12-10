// Multibranch: develop -> test -> prod.
// develop construye (validación) y promueve a test; test despliega en /pmng-test;
// prod despliega en /pmng solo con push directo a prod. Test usa el mismo pmng-mysql con otra base.
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        COMPOSE_FILE = 'docker-compose.yml'
        PROMOTE_TO = 'test'
        URL_BASE = "${env.BRANCH_NAME == 'test' ? 'https://nadyta.duckdns.org/pmng-test' : 'https://nadyta.duckdns.org/pmng'}"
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
            when { branch 'develop' }
            steps {
                withCredentials([file(credentialsId: 'pmng-env-prod', variable: 'ENV_FILE')]) {
                    sh '''
                        export IMAGE_TAG=ci-${BRANCH_NAME}
                        docker compose -p pmng-ci -f ${COMPOSE_FILE} --env-file "$ENV_FILE" build pmng-backend pmng-frontend
                    '''
                }
            }
        }

        stage('Desplegar test') {
            when { branch 'test' }
            steps {
                withCredentials([file(credentialsId: 'pmng-env-prod', variable: 'ENV_FILE')]) {
                    sh '''
                        docker compose -p pmng-test -f docker-compose.test.yml --env-file "$ENV_FILE" up -d --build
                        docker compose -p pmng-test -f docker-compose.test.yml --env-file "$ENV_FILE" ps
                        docker exec nginx nginx -s reload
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
            when { anyOf { branch 'test'; branch 'prod' } }
            steps {
                sh '''
                    for i in $(seq 1 36); do
                      front=$(curl -sk -o /dev/null -w "%{http_code}" ${URL_BASE}/)
                      api=$(curl -sk -o /dev/null -w "%{http_code}" ${URL_BASE}-api/)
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
            when { branch 'develop' }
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
}
