module Api
  module V1
    class BaseController < ActionController::Base
      skip_forgery_protection
    end
  end
end
