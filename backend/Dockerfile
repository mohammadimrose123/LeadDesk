# Stage 1: Build Java Application using Maven
FROM maven:3.9.9-eclipse-temurin-21-alpine AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B 2>/dev/null || true
COPY src ./src
RUN mvn package -DskipTests

# Stage 2: Production JRE Image
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
ENV PORT=8080
EXPOSE 8080
COPY --from=builder /app/target/leaddesk-backend-1.0.0.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
