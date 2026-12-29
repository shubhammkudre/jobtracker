FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
copy pom.xml .
copy src ./src
RUN mvn -q -Dmaven.test.skip=true package
 FROM eclipse-temurin:21-jre
WORKDIR /app
COPU --from=build /app/target/*.jar app.jar
ENV JAVA_TOOL_OPTIONS="-XX:MacRAMPercentage=70"
EXPOSE 8080
ENTRYPOINT ["java","-jar","app.jar"]
