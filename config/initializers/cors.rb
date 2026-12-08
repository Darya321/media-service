# Разрешаем мини-аппу (localhost:8080) читать API бэкенда.
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins "http://localhost:8080"
    resource "/api/*", headers: :any, methods: [:get, :options, :head]
  end
end
