json.id            publication.id
json.slug          publication.slug
json.title         publication.title
json.lead          publication.lead
json.author        publication.author
json.published_on  publication.published_on
json.reading_time  publication.reading_time
json.cover_url     publication.cover_url

json.category do
  json.id   publication.category.id
  json.name publication.category.name
  json.slug publication.category.slug
end
