# Build a static API binary, then run only that binary in a minimal non-root image.
FROM golang:1.27.5-alpine AS build

WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/blackout-api .

FROM scratch

COPY --from=build /out/blackout-api /blackout-api

USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["/blackout-api"]
