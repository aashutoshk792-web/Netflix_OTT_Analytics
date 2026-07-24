from statsmodels.stats.proportion import proportions_ztest

clicks = [350, 450]
impressions = [5000, 5000]

z_stat, p_value = proportions_ztest(
    clicks,
    impressions
)

print("Z Statistic:", z_stat)
print("P Value:", p_value)

if p_value < 0.05:
    print("Significant Improvement")
else:
    print("Not Significant")