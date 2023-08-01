async function loadMultipleFiles() {
    try {
        // A list of files to read
        const files = [
            Gio.File.new_for_path('test-file1.txt'),
            Gio.File.new_for_path('test-file2.txt'),
            Gio.File.new_for_path('test-file3.txt'),
        ];

        // Creating a Promise for each operation
        const operations = files.map(file => loadContents(file));

        // Run them all in parallel
        const results = await Promise.all(operations);

        results.forEach((result, i) => {
            log(`Read ${result.length} bytes from "${files[i].get_basename()}"`);
        });
    } catch (e) {
        logError(e);
    }
}
