# ML-Based Internship Recommendation System: data

| File | Module | Input | Target | Type |
|---|---|---|---|---|
| data/ranking/ranking_dataset.csv | Eligibility, XGBoost, SHAP, skill gap | skill_match_ratio, work_mode_match, location_match, interest_match | recommended | Synthetic |
| data/text/text_train, val, test | Sentence-BERT classification | resume_text, job_description_text | label | Public resume/job text |
| data/match/match_train, test | TF-IDF vs Sentence-BERT ranking | skills, job_position_name, skills_required, job_responsibilities | matched_score | Dataset's own score |
| data/resumes/resumes_with_skills.csv | Resume upload, skill extraction | resume_text | none | Public resumes |
| data/catalog/internships_synthetic.csv | App: internships to recommend | - | none | Synthetic |
| data/catalog/internshala_real_listings.csv | App demo: real listings (no skills) | - | none | Scraped, older listings |

## Rules
- Do not merge these files for training.
- ranking: do not use match_score as a feature. Use the split column.
- Ranking results only show that the model relearns a rule.
- Do not report synthetic results as real-world performance.
- Add the source link and licence of every public dataset to your report.
- student_id and internship_id in ranking match internships_synthetic.csv, not the Internshala file.
