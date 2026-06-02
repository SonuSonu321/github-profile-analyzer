const db = require('../config/database');

class DatabaseService {
  async saveProfile(profileData) {
    const query = `
      INSERT INTO profiles (
        username, name, bio, avatar_url, public_repos, followers, following,
        created_at_github, total_stars, total_forks, most_used_language,
        company, location, blog, twitter_username
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        bio = VALUES(bio),
        avatar_url = VALUES(avatar_url),
        public_repos = VALUES(public_repos),
        followers = VALUES(followers),
        following = VALUES(following),
        total_stars = VALUES(total_stars),
        total_forks = VALUES(total_forks),
        most_used_language = VALUES(most_used_language),
        company = VALUES(company),
        location = VALUES(location),
        blog = VALUES(blog),
        twitter_username = VALUES(twitter_username),
        analyzed_at = CURRENT_TIMESTAMP
    `;

    const values = [
      profileData.username,
      profileData.name,
      profileData.bio,
      profileData.avatar_url,
      profileData.public_repos,
      profileData.followers,
      profileData.following,
      profileData.created_at_github,
      profileData.total_stars,
      profileData.total_forks,
      profileData.most_used_language,
      profileData.company,
      profileData.location,
      profileData.blog,
      profileData.twitter_username
    ];

    const [result] = await db.execute(query, values);
    return result;
  }

  async getAllProfiles() {
    const query = 'SELECT * FROM profiles ORDER BY analyzed_at DESC';
    const [rows] = await db.execute(query);
    return rows;
  }

  async getProfileByUsername(username) {
    const query = 'SELECT * FROM profiles WHERE username = ?';
    const [rows] = await db.execute(query, [username]);
    return rows[0];
  }
}

module.exports = new DatabaseService();
