# Addresses of the site before December 2026 lead to their nearest place on this one: _data/moved.yml.
module Moved
  class Generator < Jekyll::Generator
    def generate(site)
      site.data["moved"].each do |to, group|
        group["from"].each do |address|
          page = Jekyll::PageWithoutAFile.new(site, site.source, address.sub(%r{\A/|/\z}, ""), "index.html")
          page.data.merge!("layout" => "site", "title" => group["title"], "permalink" => address, "redirect" => to, "sitemap" => false)
          page.content = %(<main id="main" class="wrap detail"><p><a href="#{to}">#{group["title"]}</a></p></main>\n)
          site.pages << page
        end
      end
    end
  end
end
