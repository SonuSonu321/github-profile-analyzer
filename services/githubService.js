const axios = require('axios');
require('dotenv').config();

class GitHubService {
  constructor() {
    this.baseURL = 'https://api.github.com';
  }

  getHeaders() {
    const headers = { 'Accept': 'application/vnd.github.v3+json' };
    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    return headers;
  }

  async getUserProfile(username) {
    try {
      const response = await axios.get(`${this.baseURL}/users/${username}`, {
        headers: this.getHeaders()
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('User not found');
      }
      const detail = error.response?.data?.message || error.message;
      const tokenPresent = !!process.env.GITHUB_TOKEN;
      throw new Error(`GitHub API error: ${detail} | token_present: ${tokenPresent}`);
    }
  }

  async getUserRepos(username) {
    try {
      const response = await axios.get(`${this.baseURL}/users/${username}/repos`, {
        headers: this.getHeaders(),
        params: {
          per_page: 100,
          sort: 'updated'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch repositories: ${error.message}`);
    }
  }

  async analyzeProfile(username) {
    const profile = await this.getUserProfile(username);
    const repos = await this.getUserRepos(username);

    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
    
    const languages = repos
      .filter(repo => repo.language)
      .map(repo => repo.language);
    
    const mostUsedLanguage = languages.length > 0 
      ? languages.sort((a, b) =>
          languages.filter(lang => lang === b).length - 
          languages.filter(lang => lang === a).length
        )[0]
      : null;

    return {
      username: profile.login,
      name: profile.name,
      bio: profile.bio,
      avatar_url: profile.avatar_url,
      public_repos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      created_at_github: new Date(profile.created_at),
      total_stars: totalStars,
      total_forks: totalForks,
      most_used_language: mostUsedLanguage,
      company: profile.company,
      location: profile.location,
      blog: profile.blog,
      twitter_username: profile.twitter_username
    };
  }
}

module.exports = new GitHubService();
