json.partial! "api/v1/categories/category", category: @category
json.publications @publications, partial: "api/v1/publications/publication", as: :publication
