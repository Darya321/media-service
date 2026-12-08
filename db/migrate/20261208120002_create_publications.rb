class CreatePublications < ActiveRecord::Migration[8.1]
  def change
    create_table :publications do |t|
      t.string  :title, null: false
      t.string  :slug
      t.text    :lead
      t.text    :body
      t.string  :author, default: "Редакция PACKLINK"
      t.date    :published_on
      t.integer :reading_time
      t.string  :cover_url
      t.references :category, null: false, foreign_key: true

      t.timestamps
    end
    add_index :publications, :slug, unique: true
  end
end
