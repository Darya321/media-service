module Api
  module V1
    class PublicationsController < BaseController
      def index
        @publications = Publication.includes(:category).recent
      end

      def show
        @publication = Publication.find(params[:id])
      end
    end
  end
end
