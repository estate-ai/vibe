import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropMenu,
  DropMenuContent,
  DropMenuItem,
  DropMenuLabel,
  DropMenuSeparator,
  DropMenuShortcut,
  DropMenuTrigger,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui";
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  ChevronRight,
  FileText,
  MoreHorizontal,
  Search,
  Trash2,
} from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  "Tokens",
  "Button",
  "Card",
  "Checkbox",
  "Input",
  "Select",
  "Progress",
  "Tabs",
  "Alert",
  "Badge",
  "Dialog",
  "DropMenu",
];

function CodeLine({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border-subtle bg-surface-panel-muted px-2.5 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
      {children}
    </div>
  );
}

function ComponentSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-border-subtle pt-8">
      <div className="mb-4 flex flex-col gap-1">
        <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">{children}</div>
    </section>
  );
}

function Swatch({
  name,
  swatchClassName,
}: {
  name: string;
  swatchClassName: string;
}) {
  return (
    <div className="grid gap-1.5">
      <div
        className={`h-12 rounded-md border border-border-subtle ${swatchClassName}`}
      />
      <span className="font-mono text-[11px] leading-4 text-muted-foreground">
        {name}
      </span>
    </div>
  );
}

const colorTokens: { name: string; swatchClassName: string }[] = [
  { name: "background", swatchClassName: "bg-background" },
  { name: "card", swatchClassName: "bg-card" },
  { name: "foreground", swatchClassName: "bg-foreground" },
  { name: "primary", swatchClassName: "bg-primary" },
  { name: "primary-soft", swatchClassName: "bg-primary-soft" },
  { name: "secondary", swatchClassName: "bg-secondary" },
  { name: "accent", swatchClassName: "bg-accent" },
  { name: "muted", swatchClassName: "bg-muted" },
  { name: "success", swatchClassName: "bg-success" },
  { name: "warning", swatchClassName: "bg-warning" },
  { name: "destructive", swatchClassName: "bg-destructive" },
  { name: "surface-panel-muted", swatchClassName: "bg-surface-panel-muted" },
  { name: "border", swatchClassName: "bg-border" },
  { name: "text-subtle", swatchClassName: "bg-text-subtle" },
];

function ExampleBox({
  title,
  code,
  children,
}: {
  title: string;
  code: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-48 gap-4 rounded-lg border border-border-subtle bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
      </div>
      <div className="flex min-h-20 items-center rounded-lg border border-border-subtle bg-surface-panel-muted p-4">
        {children}
      </div>
      <CodeLine>{code}</CodeLine>
    </div>
  );
}

export default function SharedUiPage() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-8">
        <header className="grid gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="grid gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Shared UI
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Component Variant Board
              </h1>
            </div>
            <ThemeToggle />
          </div>
          <div className="grid gap-2">
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
              대부분의 컴포넌트는 커스텀 토큰을 적용한 <b>default</b>와 원래
              shadcn 스타일을 복원한 <b>shadcn</b> variant를 함께 제공합니다. 단,
              복합 컴포넌트(Card·Alert·Dialog)는 하위 요소 스타일 동기화를 위해
              하우스 스타일 단일 구성으로 통일했습니다.
            </p>
          </div>

          <nav className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section.toLowerCase()}`}
                className="rounded-md border border-border-subtle bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
              >
                {section}
              </a>
            ))}
          </nav>
        </header>

        <section
          id="tokens"
          className="scroll-mt-8 border-t border-border-subtle pt-8"
        >
          <div className="mb-4 flex flex-col gap-1">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Design Tokens
            </h2>
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
              globals.css에 정의된 색·radius·타이포·스크롤바 토큰입니다. 우측 상단
              다크 모드 토글로 <b>.dark</b> 토큰까지 함께 확인할 수 있습니다.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-lg border border-border-subtle bg-card p-4 shadow-sm">
              <h3 className="mb-3 text-sm font-bold text-foreground">
                Color Tokens
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {colorTokens.map((token) => (
                  <Swatch
                    key={token.name}
                    name={token.name}
                    swatchClassName={token.swatchClassName}
                  />
                ))}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <div className="grid content-start gap-4 rounded-lg border border-border-subtle bg-card p-4 shadow-sm">
                <h3 className="text-sm font-bold text-foreground">Radius Scale</h3>
                <div className="flex flex-wrap items-end gap-4">
                  <div className="grid justify-items-center gap-1.5">
                    <div className="size-14 rounded-sm bg-primary-soft" />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      sm
                    </span>
                  </div>
                  <div className="grid justify-items-center gap-1.5">
                    <div className="size-14 rounded-md bg-primary-soft" />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      md
                    </span>
                  </div>
                  <div className="grid justify-items-center gap-1.5">
                    <div className="size-14 rounded-lg bg-primary-soft" />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      lg
                    </span>
                  </div>
                  <div className="grid justify-items-center gap-1.5">
                    <div className="size-14 rounded-xl bg-primary-soft" />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      xl
                    </span>
                  </div>
                </div>
                <CodeLine>--radius 0.75rem → sm/md/lg/xl 파생</CodeLine>
              </div>

              <div className="grid content-start gap-3 rounded-lg border border-border-subtle bg-card p-4 shadow-sm">
                <h3 className="text-sm font-bold text-foreground">Typography</h3>
                <div className="grid gap-1">
                  <p className="font-sans text-2xl font-bold text-foreground">
                    가나다 Aa 12345
                  </p>
                  <p className="font-sans text-sm text-muted-foreground">
                    font-sans — Pretendard Variable
                  </p>
                </div>
                <p className="font-mono text-sm text-foreground">
                  const ratio = 0.625;
                </p>
                <CodeLine>font-sans / font-mono</CodeLine>
              </div>

              <div className="grid content-start gap-3 rounded-lg border border-border-subtle bg-card p-4 shadow-sm">
                <h3 className="text-sm font-bold text-foreground">
                  Scrollbar / Selection
                </h3>
                <div className="custom-scrollbar h-20 overflow-y-auto rounded-md border border-border-subtle bg-surface-panel-muted p-2 text-xs leading-5 text-muted-foreground">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <p key={i}>스크롤 라인 {i + 1} — .custom-scrollbar 유틸</p>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  이 문장을 드래그하면 ::selection 색(primary-soft)을 확인할 수
                  있습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ComponentSection
          id="button"
          title="Button"
          description="default와 size default만 커스텀입니다. shadcn의 기존 variant/size 이름은 원본값을 유지합니다."
        >
          <ExampleBox title="Custom Default" code="<Button>저장</Button>">
            <Button>저장</Button>
          </ExampleBox>
          <ExampleBox
            title="shadcn Default"
            code='<Button variant="shadcn" size="shadcn">shadcn</Button>'
          >
            <Button variant="shadcn" size="shadcn">
              shadcn
            </Button>
          </ExampleBox>
          <ExampleBox
            title="Original Variants"
            code='variant="outline | secondary | ghost | destructive | link"'
          >
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">
                <Trash2 className="size-4" />
                Delete
              </Button>
            </div>
          </ExampleBox>
          <ExampleBox title="Original Sizes" code='size="sm | lg | icon"'>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="search">
                <Search className="size-4" />
              </Button>
            </div>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="card"
          title="Card"
          description="구분선·hoverable 상태를 포함한 하우스 스타일 단일 구성입니다. slot별 className으로 확장합니다."
        >
          <ExampleBox title="Default" code="<Card hoverable>">
            <Card hoverable className="w-full max-w-sm">
              <CardHeader>
                <CardTitle>성수 후보지</CardTitle>
                <CardDescription>border-subtle, footer divider</CardDescription>
              </CardHeader>
              <CardContent>유동인구와 임대료 조건이 안정적입니다.</CardContent>
              <CardFooter>
                <Button size="sm">보기</Button>
              </CardFooter>
            </Card>
          </ExampleBox>
          <ExampleBox title="Compact" code="헤더 + 콘텐츠 (footer 없음)">
            <Card className="w-full max-w-sm">
              <CardHeader>
                <CardTitle>연남 후보지</CardTitle>
                <CardDescription>footer 없이 구성</CardDescription>
              </CardHeader>
              <CardContent>주말 유동인구가 특히 높습니다.</CardContent>
            </Card>
          </ExampleBox>
          <ExampleBox title="Custom className" code='className="border-t-4 border-t-primary"'>
            <Card className="w-full max-w-sm border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle>확장 예시</CardTitle>
                <CardDescription>slot별 className 조정 가능</CardDescription>
              </CardHeader>
              <CardContent className="text-foreground">상단 강조선을 추가했습니다.</CardContent>
            </Card>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="checkbox"
          title="Checkbox"
          description="default는 white surface와 rounded-md를 더하고, shadcn은 원본 rounded-[4px]을 유지합니다."
        >
          <ExampleBox title="Default" code="<Checkbox defaultChecked />">
            <div className="grid gap-3">
              <label className="flex items-center gap-2">
                <Checkbox defaultChecked />
                <Label>상권 추천 알림 받기</Label>
              </label>
              <label className="flex items-center gap-2">
                <Checkbox />
                <Label>주말 데이터 포함</Label>
              </label>
            </div>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<Checkbox variant="shadcn" />'>
            <label className="flex items-center gap-2">
              <Checkbox variant="shadcn" defaultChecked />
              <Label variant="shadcn">shadcn checkbox</Label>
            </label>
          </ExampleBox>
          <ExampleBox title="Disabled" code="<Checkbox disabled />">
            <label className="flex items-center gap-2 text-muted-foreground">
              <Checkbox disabled />
              <Label>비활성 옵션</Label>
            </label>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="input"
          title="Input / Label"
          description="default는 h-10 rounded-lg white input입니다. shadcn은 h-9 rounded-md transparent input입니다."
        >
          <ExampleBox title="Default" code="<Label /> + <Input />">
            <div className="grid w-full max-w-sm gap-2">
              <Label htmlFor="store-name">상호명</Label>
              <Input id="store-name" placeholder="예: 로컬브루 성수점" />
            </div>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<Input variant="shadcn" />'>
            <div className="grid w-full max-w-sm gap-2">
              <Label variant="shadcn" htmlFor="store-name-shadcn">
                상호명
              </Label>
              <Input
                variant="shadcn"
                id="store-name-shadcn"
                placeholder="shadcn input"
              />
            </div>
          </ExampleBox>
          <ExampleBox title="Invalid" code='<Input aria-invalid="true" />'>
            <div className="grid w-full max-w-sm gap-2">
              <Label htmlFor="budget">예산</Label>
              <Input id="budget" aria-invalid="true" defaultValue="만원" />
              <p className="text-xs text-destructive">숫자만 입력해주세요.</p>
            </div>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="select"
          title="Select"
          description="default는 rounded-lg white trigger입니다. shadcn은 rounded-md transparent trigger와 원본 item radius입니다."
        >
          <ExampleBox title="Default" code="<SelectTrigger>">
            <Select defaultValue="seongsu">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="상권 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="seongsu">성수</SelectItem>
                <SelectItem value="yeonnam">연남</SelectItem>
                <SelectItem value="gangnam">강남역</SelectItem>
              </SelectContent>
            </Select>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<SelectTrigger variant="shadcn">'>
            <Select defaultValue="gangnam">
              <SelectTrigger variant="shadcn" className="w-full">
                <SelectValue placeholder="상권 선택" />
              </SelectTrigger>
              <SelectContent variant="shadcn">
                <SelectItem variant="shadcn" value="seongsu">
                  성수
                </SelectItem>
                <SelectItem variant="shadcn" value="yeonnam">
                  연남
                </SelectItem>
                <SelectItem variant="shadcn" value="gangnam">
                  강남역
                </SelectItem>
              </SelectContent>
            </Select>
          </ExampleBox>
          <ExampleBox title="Disabled Item" code="<SelectItem disabled>">
            <Select defaultValue="gangnam">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="상권 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="seongsu">성수</SelectItem>
                <SelectItem disabled value="yeonnam">
                  연남 준비중
                </SelectItem>
                <SelectItem value="gangnam">강남역</SelectItem>
              </SelectContent>
            </Select>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="progress"
          title="Progress"
          description="default는 width 기반 얇은 bar입니다. shadcn은 transform 기반 원본 indicator입니다."
        >
          <ExampleBox title="Default" code="<Progress value={60} />">
            <div className="grid w-full gap-2">
              <div className="flex justify-between text-xs text-text-subtle">
                <span>질문 3 / 5</span>
                <span>60%</span>
              </div>
              <Progress value={60} />
            </div>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<Progress variant="shadcn" value={60} />'>
            <Progress variant="shadcn" value={60} />
          </ExampleBox>
          <ExampleBox title="Custom indicator" code='indicatorClassName="bg-success"'>
            <Progress value={82} indicatorClassName="bg-success" />
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="tabs"
          title="Tabs"
          description="default는 밑줄형 탭입니다. shadcn은 원본 pill tab입니다."
        >
          <ExampleBox title="Default" code="<TabsList> + <TabsTrigger>">
            <Tabs defaultValue="traffic" className="w-full">
              <TabsList>
                <TabsTrigger value="traffic">유동인구</TabsTrigger>
                <TabsTrigger value="demo">연령분포</TabsTrigger>
                <TabsTrigger value="sector">업종</TabsTrigger>
              </TabsList>
              <TabsContent value="traffic" className="mt-3 rounded-md border p-3 text-sm">
                18시 이후 유입이 증가합니다.
              </TabsContent>
              <TabsContent value="demo" className="mt-3 rounded-md border p-3 text-sm">
                20-30대 비중이 높습니다.
              </TabsContent>
              <TabsContent value="sector" className="mt-3 rounded-md border p-3 text-sm">
                카페 업종 밀집도가 높습니다.
              </TabsContent>
            </Tabs>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<TabsList variant="shadcn">'>
            <Tabs defaultValue="summary" className="w-full">
              <TabsList variant="shadcn">
                <TabsTrigger variant="shadcn" value="summary">
                  요약
                </TabsTrigger>
                <TabsTrigger variant="shadcn" value="report">
                  리포트
                </TabsTrigger>
                <TabsTrigger variant="shadcn" value="memo">
                  메모
                </TabsTrigger>
              </TabsList>
              <TabsContent value="summary" className="mt-3 rounded-md border p-3 text-sm">
                shadcn pill tab입니다.
              </TabsContent>
            </Tabs>
          </ExampleBox>
          <ExampleBox title="Full Width" code='className="w-full"'>
            <Tabs defaultValue="a" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger className="flex-1" value="a">
                  A
                </TabsTrigger>
                <TabsTrigger className="flex-1" value="b">
                  B
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="alert"
          title="Alert"
          description="default 안내 surface와 info·success·warning·destructive 상태 variant를 제공합니다. 제목/설명 타이포는 하우스 스타일로 통일됩니다."
        >
          <ExampleBox title="Default" code="<Alert>">
            <Alert>
              <AlertCircle />
              <AlertTitle>분석 조건 저장됨</AlertTitle>
              <AlertDescription>
                선택한 업종과 예산이 다음 리포트에 반영됩니다.
              </AlertDescription>
            </Alert>
          </ExampleBox>
          <ExampleBox title="Info / Destructive" code='variant="info | destructive"'>
            <div className="grid gap-2">
              <Alert variant="info">
                <AlertCircle />
                <AlertTitle>분석 팁</AlertTitle>
                <AlertDescription>조건을 좁힐수록 추천 정확도가 올라갑니다.</AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertCircle />
                <AlertTitle>삭제됨</AlertTitle>
                <AlertDescription>후보지가 목록에서 제거되었습니다.</AlertDescription>
              </Alert>
            </div>
          </ExampleBox>
          <ExampleBox title="Status" code='variant="success | warning"'>
            <div className="grid gap-2">
              <Alert variant="success">
                <CheckCircle2 />
                <AlertTitle>완료</AlertTitle>
                <AlertDescription>리포트 생성이 끝났습니다.</AlertDescription>
              </Alert>
              <Alert variant="warning">
                <AlertCircle />
                <AlertTitle>확인 필요</AlertTitle>
                <AlertDescription>임대료 데이터가 일부 누락되었습니다.</AlertDescription>
              </Alert>
            </div>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="badge"
          title="Badge"
          description="default는 primary-soft 토큰을 씁니다. shadcn과 기존 badge variant들은 원본값을 유지합니다."
        >
          <ExampleBox title="Default" code="<Badge>추천</Badge>">
            <div className="flex flex-wrap gap-2">
              <Badge>추천</Badge>
              <Badge>
                <Bell className="size-3" />
                알림
              </Badge>
            </div>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<Badge variant="shadcn">'>
            <Badge variant="shadcn">shadcn</Badge>
          </ExampleBox>
          <ExampleBox title="Original Variants" code='variant="secondary | outline | destructive"'>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">
                <FileText className="size-3" />
                Outline
              </Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="dialog"
          title="Dialog"
          description="blur overlay와 divider header/footer를 갖춘 프로젝트 modal chrome으로 단일화했습니다."
        >
          <ExampleBox title="Default" code="<DialogContent>">
            <Dialog>
              <DialogTrigger asChild>
                <Button>리포트 미리보기</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>성수 상권 리포트</DialogTitle>
                  <DialogDescription>
                    선택 조건을 바탕으로 생성된 리포트 요약입니다.
                  </DialogDescription>
                </DialogHeader>
                <div className="rounded-lg border bg-surface-panel-muted p-4 text-sm text-muted-foreground">
                  예상 월 매출과 유동인구 지표가 기준 이상입니다.
                </div>
                <DialogFooter>
                  <Button variant="outline">취소</Button>
                  <Button>저장</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </ExampleBox>
          <ExampleBox title="Destructive Action" code="삭제 확인 모달">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="size-4" />
                  후보지 삭제
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>후보지를 삭제할까요?</DialogTitle>
                  <DialogDescription>
                    삭제하면 저장된 분석 조건도 함께 사라집니다.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline">취소</Button>
                  <Button variant="destructive">삭제</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </ExampleBox>
          <ExampleBox title="No Close Button" code="showCloseButton={false}">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">닫기 버튼 없음</Button>
              </DialogTrigger>
              <DialogContent showCloseButton={false} className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>간단 확인</DialogTitle>
                  <DialogDescription>showCloseButton=false 상태입니다.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button>확인</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </ExampleBox>
        </ComponentSection>

        <ComponentSection
          id="dropmenu"
          title="DropMenu"
          description="Radix DropdownMenu 기반입니다. default는 프로젝트 trigger, shadcn은 원본 content/item radius와 motion입니다."
        >
          <ExampleBox title="Default" code="Label + Separator + Shortcut">
            <DropMenu>
              <DropMenuTrigger>
                <MoreHorizontal className="size-4" />
                메뉴 열기
              </DropMenuTrigger>
              <DropMenuContent>
                <DropMenuLabel>상권 작업</DropMenuLabel>
                <DropMenuItem>
                  리포트 열기
                  <DropMenuShortcut>⌘O</DropMenuShortcut>
                </DropMenuItem>
                <DropMenuItem>후보지 비교</DropMenuItem>
                <DropMenuSeparator />
                <DropMenuItem className="text-destructive">
                  삭제
                  <DropMenuShortcut>⌘⌫</DropMenuShortcut>
                </DropMenuItem>
              </DropMenuContent>
            </DropMenu>
          </ExampleBox>
          <ExampleBox title="shadcn" code='<DropMenuContent variant="shadcn">'>
            <DropMenu>
              <DropMenuTrigger variant="shadcn">
                작업
                <ChevronRight className="size-4" />
              </DropMenuTrigger>
              <DropMenuContent variant="shadcn">
                <DropMenuItem variant="shadcn">즐겨찾기 추가</DropMenuItem>
                <DropMenuItem variant="shadcn">메모 남기기</DropMenuItem>
                <DropMenuItem variant="shadcn">공유 링크 복사</DropMenuItem>
              </DropMenuContent>
            </DropMenu>
          </ExampleBox>
          <ExampleBox title="Disabled Item" code="<DropMenuItem disabled>">
            <DropMenu>
              <DropMenuTrigger className="w-36 justify-between">상권 작업</DropMenuTrigger>
              <DropMenuContent>
                <DropMenuItem>열기</DropMenuItem>
                <DropMenuItem disabled>분석중</DropMenuItem>
                <DropMenuItem>복사</DropMenuItem>
              </DropMenuContent>
            </DropMenu>
          </ExampleBox>
        </ComponentSection>
      </div>
    </main>
  );
}
