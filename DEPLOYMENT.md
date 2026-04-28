# 部署指南

## 步骤 1：上传到GitHub

### 1.1 创建GitHub仓库

1. 访问 https://github.com/new
2. 输入仓库名称：`english-word-game`
3. 描述：`A cartoon-style English vocabulary learning game for primary school students`
4. 选择 `Public`（公开）
5. 不需要创建README、.gitignore或License（我们已经有了）
6. 点击 "Create repository"

### 1.2 推送代码到GitHub

复制仓库创建后显示的命令，在本地运行：

```bash
cd c:\Users\aylwy\Downloads\English

# 重命名分支为 main（如果需要）
git branch -M main

# 关联远程仓库（将YOUR_USERNAME替换为你的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/english-word-game.git

# 推送代码到GitHub
git push -u origin main
```

**注意**：第一次推送时可能需要输入GitHub的个人访问令牌（Personal Access Token）而不是密码。

## 步骤 2：在Netlify上部署

### 2.1 连接GitHub账户

1. 访问 https://netlify.com
2. 点击 "Sign up"（如果没有账户）或 "Log in"（如果已有账户）
3. 选择 "GitHub" 作为注册/登录方式
4. 授权Netlify访问你的GitHub账户

### 2.2 创建新站点

1. 点击 "Add new site"
2. 选择 "Import an existing project"
3. 选择 "GitHub"
4. 找到并选择 `english-word-game` 仓库
5. 配置部署设置：
   - **Branch to deploy**：`main`
   - **Build command**：留空（我们是静态网站）
   - **Publish directory**：`.`（项目根目录）
6. 点击 "Deploy site"

### 2.3 获取部署链接

部署完成后，Netlify会分配一个临时URL，如：
```
https://[random-name].netlify.app
```

### 2.4 自定义域名（可选）

如果你有自己的域名，可以：
1. 在Netlify项目设置中的 "Domain settings" 中添加自定义域名
2. 更新你的域名DNS设置以指向Netlify

## 步骤 3：日常更新和部署

每当你在本地进行更改时：

```bash
# 提交更改
git add .
git commit -m "你的提交信息"

# 推送到GitHub
git push origin main
```

Netlify会自动检测到推送，并自动重新部署网站。

## 验证部署

1. 访问你的Netlify URL
2. 测试游戏的所有功能
3. 检查手机和桌面上的响应式设计

## 常见问题

### Q1: 推送时出现"permission denied"错误
**解决方案**：
- 使用SSH密钥而不是HTTPS，或
- 使用GitHub的个人访问令牌（PAT）替代密码

### Q2: Netlify部署失败
- 检查仓库是否为公开
- 检查Netlify是否有访问权限
- 查看Netlify的构建日志获取错误信息

### Q3: 游戏在Netlify上加载缓慢
- 检查浏览器缓存：Ctrl+Shift+Delete 清除缓存并重新加载
- Netlify免费版本的CDN足够快，如果仍然慢，可以升级到Netlify Pro

### Q4: 想要更改部署URL
在Netlify的 "Site settings" → "General" → "Site details" 中修改site name

## 监控和维护

### 查看部署历史
在Netlify项目中的 "Deploys" 选项卡中可以看到所有部署历史

### 查看分析
Netlify提供简单的分析统计，可在 "Analytics" 中查看

### 性能优化（未来）
- 考虑添加PWA支持以实现离线功能
- 使用更小的图片格式（WebP）
- 启用Gzip压缩

---

**提示**：一旦完成初次部署，后续所有的代码推送都会自动触发重新部署，无需手动干预。
