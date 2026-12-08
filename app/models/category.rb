class Category < ApplicationRecord
  has_many :publications, dependent: :destroy

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true
end
