
import Container from "@/components/ui/container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#45423b] bg-[#302e29]">
      <Container>
        <div className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white">
              © {year} Walid Hassan Riyad.
            </p>

            <p className="mt-1 text-xs text-[#b5b0a5]">
              Designed and developed with intention.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
