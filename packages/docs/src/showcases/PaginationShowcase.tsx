import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@registry/ui/pagination"
import { useState } from "react"
import type { LocalizedDemoProps } from "./types"

export function PaginationOverviewDemo(_props: LocalizedDemoProps) {
  const [page, setPage] = useState(2)

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#prev"
            onClick={(event) => {
              event.preventDefault()
              setPage((current) => Math.max(1, current - 1))
            }}
          />
        </PaginationItem>
        {[1, 2, 3].map((item) => (
          <PaginationItem key={item}>
            <PaginationLink
              href={`#page-${item}`}
              isActive={page === item}
              onClick={(event) => {
                event.preventDefault()
                setPage(item)
              }}
            >
              {item}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            href="#next"
            onClick={(event) => {
              event.preventDefault()
              setPage((current) => Math.min(3, current + 1))
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
