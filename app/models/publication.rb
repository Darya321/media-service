class Publication < ApplicationRecord
  belongs_to :category

  validates :title, presence: true

  scope :recent, -> { order(published_on: :desc) }
end
