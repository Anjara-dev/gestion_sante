from pyspark.sql import SparkSession
from pathlib import Path


def main():
    spark = SparkSession.builder.appName('SmartHealthAnalysis').getOrCreate()
    data_file = Path(__file__).parent / 'data' / 'sample_patients.json'

    if not data_file.exists():
        print('No sample data found. Create apps/analysis-engine/data/sample_patients.json')
        spark.stop()
        return

    df = spark.read.json(str(data_file))
    df.createOrReplaceTempView('patients')

    print('=== Total patients ===')
    spark.sql('SELECT COUNT(*) AS total_patients FROM patients').show(truncate=False)

    print('=== Sample patients ===')
    spark.sql('SELECT patient.id AS id, patient.name[0].given[0] AS firstName FROM patients LIMIT 10').show(truncate=False)

    spark.stop()


if __name__ == '__main__':
    main()
