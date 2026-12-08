Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api, defaults: { format: :json } do
    namespace :v1 do
      resources :publications, only: [:index, :show]
      resources :categories,   only: [:index, :show]
    end
  end
end
