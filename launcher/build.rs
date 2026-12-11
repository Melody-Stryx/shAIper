fn main() {
    #[cfg(windows)]
    {
        let mut res = winres::WindowsResource::new();
        res.set("FileDescription", "shAIper Launcher");
        res.set("ProductName", "shAIper");
        let _ = res.compile();
    }
}
